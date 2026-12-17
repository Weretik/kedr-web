import { formatProducts, formatSalesMonth, stabilityTexts } from '@admin/reports/model';
import { Appear, MatrixGrid, MatrixTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Stack, TextField, Typography } from '@mui/material';

import { useStockMatrix } from '../../hooks/insights/use-stock-matrix';
import { noStockMonthsText } from '../../hooks/stock-data/use-stock-month';
import { InsightPagination } from '../insights/insight-pagination';
import { InsightRequestState } from '../insights/insight-request-state';
import { NoMonthsAlert } from '../insights/no-months-alert';
import { StockProductPanel } from '../stock/stock-product-panel';

/** «Товари: важливість × стабільність» (spec admin/reports/003 R-35, concept 09). */
export function StockMatrixView() {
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
            <SectionCard
              action={
                <TextField
                  label="Пошук товару або коду"
                  onChange={(event) => view.setSearch(event.target.value)}
                  size="small"
                  value={view.search}
                />
              }
              title={`${cell}: ${formatProducts(data.total)} · ${period}`}
            >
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
