import { formatSalesMonth, stockEndTitle } from '@admin/reports/model';
import { Appear, SlowCards, SlowTable, SlowTrendChart } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';

import { InsightPagination } from '../../components/insights/insight-pagination';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { StockPageFrame } from '../../components/stock/stock-page-frame';
import { useStockSlow } from '../../hooks/stock/use-stock-slow';

const tableTitles = {
  noSales: (months: string) => `Без продажів ${months}+ міс`,
  overYear: () => 'Запас більше року',
};

/** «Залежі» (spec admin/reports/003 R-29, concept 02). */
export function StockSlowPage() {
  const view = useStockSlow();
  const { data, error, isError, refetch } = view.query;
  const month = view.month ?? '';
  const report = data && !isError && data.month === month ? data : null;

  return (
    <StockPageFrame title="Залежі" view={view}>
      {report ? (
        <>
          <Appear>
            <SlowCards
              minMonths={view.minMonths}
              mode={view.mode}
              onSelect={(mode, minMonths) => view.choose({ mode, minMonths })}
              report={report}
            />
          </Appear>
          <Appear order={1}>
            <SlowTrendChart
              report={report}
              title={`Залежі по місяцях · ${formatSalesMonth(report.trend[0]?.month ?? month).toLowerCase()} – ${formatSalesMonth(month).toLowerCase()}`}
            />
          </Appear>
          <Appear order={2}>
            <SectionCard
              title={`${tableTitles[view.mode](view.minMonths)} · ${stockEndTitle(month)}`}
            >
              <SlowTable
                chosen={view.product}
                mode={view.mode}
                month={month}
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
          notFound="За цей місяць руху товарів немає."
          onRetry={() => void refetch()}
        />
      )}
    </StockPageFrame>
  );
}
