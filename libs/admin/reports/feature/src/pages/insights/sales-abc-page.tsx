import { AdminPageHeader } from '@admin/shared/ui';
import { Stack } from '@mui/material';

import { AbcFilters } from '../../components/abc/abc-filters';
import { AbcReport } from '../../components/abc/abc-report';
import { DeviationChartPanel } from '../../components/deviations/deviation-chart-panel';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { NoMonthsAlert } from '../../components/insights/no-months-alert';
import { useSalesAbc } from '../../hooks/insights/use-sales-abc';

/** «ABC і великі покупці» (spec R-21, concept 2-abc): who makes the turnover of the period. */
export function SalesAbcPage() {
  const view = useSalesAbc();
  const { data, error, isError, isFetching, refetch } = view.query;
  const period = view.period;
  const current = data && !isError ? data : null;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="ABC і великі покупці" />
      <NoMonthsAlert
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {period ? (
        <AbcFilters hasLastYear={current?.hasLastYear} period={period} view={view} />
      ) : null}
      {period && current ? (
        <AbcReport fetching={isFetching} period={period} report={current} view={view} />
      ) : period ? (
        <InsightRequestState
          error={error}
          isError={isError}
          notFound="За цей період ще нічого не завантажено."
          onRetry={() => void refetch()}
        />
      ) : null}
      <DeviationChartPanel
        base="usual"
        measure="turnover"
        month={period?.to ?? ''}
        onClose={view.closeChart}
        target={view.target}
      />
    </Stack>
  );
}
