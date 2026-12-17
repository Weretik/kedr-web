import { formatSalesMonth, shortMonth } from '@admin/reports/model';
import {
  Appear,
  OverboughtTable,
  PurchaseCards,
  ToOrderTable,
  UnderboughtTable,
} from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';

import { InsightPagination } from '../../components/insights/insight-pagination';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { StockPageFrame } from '../../components/stock/stock-page-frame';
import { useStockPurchases } from '../../hooks/stock/use-stock-purchases';

import type { StockPurchases } from '@admin/reports/model';

const titles = { over: 'Перекупили', under: 'Не докупили', toOrder: 'Під замовлення' } as const;

function PurchasesTable({ report }: { report: StockPurchases }) {
  switch (report.kind) {
    case 'over':
      return <OverboughtTable rows={report.items} />;
    case 'under':
      return (
        <UnderboughtTable
          months={report.windowMonths}
          rangeLabel={`${shortMonth(report.from)}–${shortMonth(report.month)}`}
          rows={report.items}
        />
      );
    case 'toOrder':
      return <ToOrderTable rows={report.items} year={Number(report.month.slice(0, 4))} />;
  }
}

/** «Закупки» (spec admin/reports/003 R-30, concepts 03–05): the cards are the tabs. */
export function StockPurchasesPage() {
  const view = useStockPurchases();
  const { data, error, isError, refetch } = view.query;
  const month = view.month ?? '';
  const report = data && !isError && data.month === month && data.kind === view.kind ? data : null;
  const period = report
    ? `${formatSalesMonth(report.from).toLowerCase()} – ${formatSalesMonth(month).toLowerCase()}`
    : '';

  return (
    <StockPageFrame title="Закупки" view={view}>
      {report ? (
        <>
          <Appear>
            <PurchaseCards
              kind={view.kind}
              onSelect={view.setKind}
              totals={{ over: report.over, under: report.under, toOrder: report.toOrder }}
            />
          </Appear>
          <Appear order={1}>
            <SectionCard title={`${titles[view.kind]} · ${period}`}>
              <PurchasesTable report={report} />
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
