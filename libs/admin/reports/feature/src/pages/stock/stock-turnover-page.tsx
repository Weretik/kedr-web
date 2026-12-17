import { shortMonth, stockEndTitle } from '@admin/reports/model';
import { Appear, CoverBarsList, TurnoverCards, TurnoverTable } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Stack } from '@mui/material';

import { InsightRequestState } from '../../components/insights/insight-request-state';
import { NoMonthsAlert } from '../../components/insights/no-months-alert';
import { StockFilters } from '../../components/stock/stock-filters';
import { useStockTurnover } from '../../hooks/stock/use-stock-turnover';
import { noStockMonthsText } from '../../hooks/stock-data/use-stock-month';

/** «Оборотність» (spec admin/reports/003 R-32, concept 07). */
export function StockTurnoverPage() {
  const view = useStockTurnover();
  const { data, error, isError, refetch } = view.query;
  const month = view.month;
  const report = data && !isError && data.month === month ? data : null;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Оборотність" />
      <NoMonthsAlert
        emptyText={noStockMonthsText}
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {month ? (
        <StockFilters month={month} months={view.months} onMonthChange={view.setMonth} />
      ) : null}
      {month && report ? (
        <>
          <Appear>
            <TurnoverCards report={report} />
          </Appear>
          <Appear order={1}>
            <CoverBarsList
              groups={report.groups}
              title={`На скільки місяців вистачить складу, по групах · ${stockEndTitle(month)}`}
            />
          </Appear>
          <Appear order={2}>
            <SectionCard title={`Групи · ${stockEndTitle(month)}`}>
              <TurnoverTable
                groups={report.groups}
                trendLabel={`${shortMonth(report.from)} → ${shortMonth(month)}`}
              />
            </SectionCard>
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
