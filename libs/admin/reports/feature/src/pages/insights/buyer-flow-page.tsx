import { Appear, BuyerFlowCards, BuyerFlowChart } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Stack } from '@mui/material';
import { useState } from 'react';

import { BuyerFlowFilters } from '../../components/buyer-flow/buyer-flow-filters';
import { BuyerFlowRows } from '../../components/buyer-flow/buyer-flow-rows';
import { DeviationChartPanel } from '../../components/deviations/deviation-chart-panel';
import { InsightRequestState } from '../../components/insights/insight-request-state';
import { NoMonthsAlert } from '../../components/insights/no-months-alert';
import { useBuyerFlow } from '../../hooks/insights/use-buyer-flow';

import type { BuyerFlowRow } from '@admin/reports/model';

/** «Нові й втрачені» (spec admin/reports/002 R-20): who came and who went, month by month. */
export function BuyerFlowPage() {
  const view = useBuyerFlow();
  const { data, error, isError, isFetching, refetch } = view.query;
  const [chartRow, setChartRow] = useState<BuyerFlowRow | null>(null);
  const period = view.period;
  const current = data && !isError ? data : null;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Нові й втрачені покупці" />
      <NoMonthsAlert
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {period ? (
        <BuyerFlowFilters hasLastYear={current?.period.hasLastYear} period={period} view={view} />
      ) : null}
      {period && current ? (
        <Stack spacing={3} sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 200ms' }}>
          <Appear key={`${period.from}|${period.to}|${view.lostAfter}`}>
            <BuyerFlowCards
              data={current}
              group={view.group}
              onGroupChange={view.setGroup}
              period={period}
            />
          </Appear>
          <Appear order={1}>
            <SectionCard title="Прийшли і пішли по місяцях">
              <BuyerFlowChart months={current.months} runningUntil={current.period.runningUntil} />
            </SectionCard>
          </Appear>
          <Appear order={2}>
            <BuyerFlowRows data={current} onShowChart={setChartRow} period={period} view={view} />
          </Appear>
        </Stack>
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
        month={chartRow?.lastMonth ?? ''}
        onClose={() => setChartRow(null)}
        target={chartRow ? { row: chartRow, subject: 'buyers' } : null}
      />
    </Stack>
  );
}
