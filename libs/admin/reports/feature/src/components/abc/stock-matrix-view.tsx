import { formatProducts, formatSalesMonth, stabilityTexts } from '@admin/reports/model';
import { Appear, MatrixGrid, MatrixTable, ReportToolbar, SearchField } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Stack, Typography } from '@mui/material';

import { useStockMatrix } from '../../hooks/insights/use-stock-matrix';
import { noStockMonthsText } from '../../hooks/stock-data/use-stock-month';
import { InsightPagination } from '../insights/insight-pagination';
import { InsightRequestState } from '../insights/insight-request-state';
import { NoMonthsAlert } from '../insights/no-months-alert';
import { GroupSelect } from '../stock/group-select';
import { StockProductPanel } from '../stock/stock-product-panel';

import type { ReactNode } from 'react';

/**
 * «Товари: важливість × стабільність» (spec admin/reports/003 R-35, concept 09): the panel holds the
 * view switch and «Група»; the note names the 24 months up to the newest whole month, the search sits
 * under the panel (owner 2026-12-17).
 */
export function StockMatrixView({ lead }: { lead?: ReactNode }) {
  const view = useStockMatrix();
  const { data, error, isError, refetch } = view.query;
  const period = data
    ? `${formatSalesMonth(data.from).toLowerCase()} – ${formatSalesMonth(data.to).toLowerCase()}`
    : '';
  const cell = `${view.abcClass} · ${stabilityTexts[view.stability].short}`;

  return (
    <Stack spacing={3}>
      <NoMonthsAlert
        emptyText={noStockMonthsText}
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      <ReportToolbar
        note={period ? `Дані за 24 місяці: ${period}.` : null}
        search={
          view.month ? <SearchField onChange={view.setSearch} value={view.search} /> : undefined
        }
      >
        {lead}
        {view.month ? (
          <GroupSelect groups={view.groups} onChange={view.setGroup} value={view.group} />
        ) : null}
      </ReportToolbar>
      {data && !isError ? (
        <>
          <Appear>
            <SectionCard title={`Які товари тримати завжди, а які — під замовлення · ${period}`}>
              <Typography color="text.secondary" variant="body2">
                A — 80 % обороту, B — наступні 15 %, C — останні 5 %. Клік по клітинці — список
                товарів.
              </Typography>
              <MatrixGrid
                abcClass={view.abcClass}
                cells={data.cells}
                onSelect={(abcClass, stability) => view.choose({ abcClass, stability })}
                stability={view.stability}
              />
            </SectionCard>
          </Appear>
          <Appear order={1}>
            <SectionCard title={`${cell}: ${formatProducts(data.total)} · ${period}`}>
              <MatrixTable
                onOpen={(row) => view.openProduct(row.code)}
                rows={data.items}
                salesLabel={`Продажі ${data.from.slice(0, 4)} | ${data.to.slice(0, 4)}`}
              />
              <InsightPagination
                onPageChange={view.setPage}
                onPageSizeChange={view.setPageSize}
                page={view.page}
                pageSize={view.pageSize}
                total={data.total}
              />
            </SectionCard>
          </Appear>
        </>
      ) : view.month ? (
        <InsightRequestState
          error={error}
          isError={isError}
          notFound="Руху товарів ще немає."
          onRetry={() => void refetch()}
        />
      ) : null}
      <StockProductPanel code={view.product} month={view.month} onClose={view.closeProduct} />
    </Stack>
  );
}
