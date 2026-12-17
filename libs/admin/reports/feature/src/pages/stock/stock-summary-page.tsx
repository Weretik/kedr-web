import { formatSalesMonth, stockEndTitle } from '@admin/reports/model';
import {
  Appear,
  SummaryActions,
  SummaryCards,
  SummaryGroups,
  SummaryTops,
  SummaryTrendCard,
} from '@admin/reports/ui';
import { AdminPageHeader } from '@admin/shared/ui';
import { Box, Stack } from '@mui/material';

import { InsightRequestState } from '../../components/insights/insight-request-state';
import { NoMonthsAlert } from '../../components/insights/no-months-alert';
import { StockFilters } from '../../components/stock/stock-filters';
import { useStockSummary } from '../../hooks/stock/use-stock-summary';
import { noStockMonthsText } from '../../hooks/stock-data/use-stock-month';
import { reportsPaths } from '../../reports.paths';

/** «Склад: підсумок» (spec admin/reports/003 R-28, concept 01). */
export function StockSummaryPage() {
  const view = useStockSummary();
  const { data, error, isError, refetch } = view.query;
  const month = view.month;
  const hrefs = {
    slow: view.link(reportsPaths.stockSlow),
    over: view.link(reportsPaths.stockPurchases),
    under: view.link(reportsPaths.stockPurchases, { kind: 'under' }),
    discrepancies: view.link(reportsPaths.stockDiscrepancies),
    matching: reportsPaths.matching,
  };
  const summary = data && !isError && data.month === month ? data : null;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Склад: підсумок" />
      <NoMonthsAlert
        emptyText={noStockMonthsText}
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {month ? (
        <StockFilters month={month} months={view.months} onMonthChange={view.setMonth} />
      ) : null}
      {month && summary ? (
        <>
          <Appear>
            <SummaryCards summary={summary} />
          </Appear>
          <Box
            sx={{
              display: 'grid',
              gap: 3,
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 3fr) minmax(0, 2fr)' },
            }}
          >
            <Appear order={1} sx={{ position: 'relative', zIndex: 1 }}>
              <SummaryTrendCard
                summary={summary}
                title={`Склад і продажі · ${formatSalesMonth(summary.from).toLowerCase()} – ${formatSalesMonth(month).toLowerCase()}`}
              />
            </Appear>
            <Appear order={2}>
              <SummaryGroups
                summary={summary}
                title={`Де гроші лежать найдовше · ${stockEndTitle(month)}`}
                turnoverHref={view.link(reportsPaths.stockTurnover)}
              />
            </Appear>
          </Box>
          <Appear order={3}>
            <SummaryActions
              hrefs={hrefs}
              summary={summary}
              title={`Що вирішити · ${stockEndTitle(month)}`}
            />
          </Appear>
          <Appear order={4}>
            <SummaryTops hrefs={hrefs} period={stockEndTitle(month)} summary={summary} />
          </Appear>
        </>
      ) : month ? (
        <InsightRequestState
          error={error}
          isError={isError}
          notFound="За цей місяць руху товарів немає."
          onRetry={() => void refetch()}
        />
      ) : null}
    </Stack>
  );
}
