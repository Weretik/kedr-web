import { ReportToolbar } from '@admin/reports/ui';
import { Stack } from '@mui/material';

import { AbcFilters } from './abc-filters';
import { AbcReport } from './abc-report';
import { useSalesAbc } from '../../hooks/insights/use-sales-abc';
import { DeviationChartPanel } from '../deviations/deviation-chart-panel';
import { InsightRequestState } from '../insights/insight-request-state';
import { NoMonthsAlert } from '../insights/no-months-alert';

import type { ReactNode } from 'react';

/** The «ABC» tab of «ABC і великі покупці» (spec R-21, concept 2-abc): who makes the turnover. */
export function AbcSalesView({ lead }: { lead?: ReactNode }) {
  const view = useSalesAbc();
  const { data, error, isError, isFetching, refetch } = view.query;
  const period = view.period;
  const current = data && !isError ? data : null;

  return (
    <Stack spacing={3}>
      <NoMonthsAlert
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {period ? (
        <AbcFilters hasLastYear={current?.hasLastYear} lead={lead} period={period} view={view} />
      ) : (
        <ReportToolbar>{lead}</ReportToolbar>
      )}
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
