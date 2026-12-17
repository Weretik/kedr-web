import {
  formatMonthTitle,
  formatSalesMonth,
  monthOfAfter,
  shortMonth,
  stockForMonth,
} from '@admin/reports/model';
import {
  Appear,
  ForecastCards,
  ForecastSeasonCard,
  ForecastTable,
  SeasonChart,
} from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box } from '@mui/material';

import { InsightPagination } from '../../components/insights/insight-pagination';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { StockPageFrame } from '../../components/stock/stock-page-frame';
import { useStockForecast } from '../../hooks/stock/use-stock-forecast';

/** «Що закупити» (spec admin/reports/003 R-31, concept 06): the month after the chosen one. */
export function StockForecastPage() {
  const view = useStockForecast();
  const { data, error, isError, refetch } = view.query;
  const buyMonth = view.month ? monthOfAfter(view.month) : '';
  const report = data && !isError && data.month === buyMonth ? data : null;
  const lastYear = `${Number(buyMonth.slice(0, 4)) - 1}${buyMonth.slice(4)}`;
  const next = monthOfAfter(buyMonth);
  const forecastLabel = `Прогноз ${[buyMonth, next, monthOfAfter(next)].map(shortMonth).join(' · ')}`;

  return (
    <StockPageFrame title="Що закупити" view={view}>
      {report ? (
        <>
          <Appear>
            <ForecastCards report={report} />
          </Appear>
          <Box
            data-testid="forecast-season-pair"
            sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' } }}
          >
            <Appear order={1}>
              <SeasonChart
                report={report}
                title={`Сезонність: оборот по місяцях · ${formatSalesMonth(report.basedFrom).toLowerCase()} – ${formatSalesMonth(report.basedTo).toLowerCase()}`}
              />
            </Appear>
            <Appear order={2}>
              <ForecastSeasonCard
                report={report}
                title={`Сезон закупки · ${formatMonthTitle(buyMonth).toLowerCase()} – ${formatMonthTitle(monthOfAfter(next)).toLowerCase()}`}
              />
            </Appear>
          </Box>
          <Appear order={3}>
            <SectionCard title={`Що взяти ${stockForMonth(buyMonth)} ${buyMonth.slice(0, 4)}`}>
              <ForecastTable
                forecastLabel={forecastLabel}
                lastYearLabel={`${formatSalesMonth(lastYear)} продали`}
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
