import { discrepancyMonths, formatSalesMonth } from '@admin/reports/model';
import {
  Appear,
  DiscrepancyCards,
  DiscrepancyMonthChart,
  DiscrepancyTable,
} from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';

import { InsightPagination } from '../../components/insights/insight-pagination';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { StockPageFrame } from '../../components/stock/stock-page-frame';
import { useStockDiscrepancies } from '../../hooks/stock/use-stock-discrepancies';

const titles = { more: 'Розхід більший за продаж', less: 'Продано більше, ніж розхід' } as const;

/** «Розбіжності» (spec admin/reports/003 R-33, concept 08): the 12 stored months up to the chosen one. */
export function StockDiscrepanciesPage() {
  const view = useStockDiscrepancies();
  const { data, error, isError, refetch } = view.query;
  const month = view.month ?? '';
  const report = data && !isError && data.to === month ? data : null;
  const period = report
    ? `${formatSalesMonth(report.from).toLowerCase()} – ${formatSalesMonth(report.to).toLowerCase()}`
    : '';

  return (
    <StockPageFrame title="Розбіжності" view={view} withGroup={false}>
      {report ? (
        <>
          <Appear>
            <DiscrepancyCards
              direction={view.direction}
              onSelect={view.setDirection}
              report={report}
            />
          </Appear>
          {discrepancyMonths(report).showChart ? (
            <Appear order={1}>
              <DiscrepancyMonthChart
                report={report}
                title={`Товари з розбіжностями по місяцях · ${period}`}
              />
            </Appear>
          ) : null}
          <Appear order={2}>
            <SectionCard title={`${titles[view.direction]} · ${period}`}>
              <DiscrepancyTable
                months={report.byMonth.map((item) => item.month)}
                onOpen={(row) => view.openProduct(row.code)}
                rows={report.items}
              />
              <InsightPagination
                onPageChange={view.setPage}
                onPageSizeChange={view.setPageSize}
                page={view.page}
                pageSize={view.pageSize}
                total={report.total}
              />
            </SectionCard>
          </Appear>
        </>
      ) : (
        <InsightRequestState
          error={error}
          isError={isError}
          notFound="За цей період руху товарів немає."
          onRetry={() => void refetch()}
        />
      )}
    </StockPageFrame>
  );
}
