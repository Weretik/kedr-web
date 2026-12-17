import { rowChartMonth } from '@admin/reports/model';
import {
  Appear,
  PeriodBar,
  SearchField,
  SubjectToggle,
  YearOverYearCards,
} from '@admin/reports/ui';
import { Alert, Stack } from '@mui/material';
import { useState } from 'react';

import { OverviewYearRows } from './overview-year-rows';
import { OverviewYearTops } from './overview-year-tops';
import { useYearOverYear } from '../../../hooks/overview/use-year-over-year';
import { DeviationChartPanel } from '../../deviations/deviation-chart-panel';
import { InsightRequestState } from '../../insights/insight-request-state';
import { NoMonthsAlert } from '../../insights/no-months-alert';

import type { ChartTarget } from '../../deviations/deviation-chart-panel';
import type { PeriodKind } from '@admin/reports/model';

/** «Огляд продажів» · «Рік до року» (spec admin/reports/002 R-19). */
export function OverviewYearView({ onKindChange }: { onKindChange: (kind: PeriodKind) => void }) {
  const view = useYearOverYear();
  const { data, error, isError, isFetching, refetch } = view.query;
  const [chart, setChart] = useState<{ target: ChartTarget; month: string } | null>(null);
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
        <PeriodBar
          hasLastYear={current?.period.hasLastYear}
          months={view.months}
          onChange={view.setPeriod}
          onKindChange={onKindChange}
          period={period}
          search={<SearchField onChange={view.setSearch} value={view.search} />}
        >
          <SubjectToggle onChange={view.setSubject} value={view.subject} />
        </PeriodBar>
      ) : null}
      {period && current ? (
        <Stack spacing={3} sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 200ms' }}>
          {current.period.hasLastYear ? null : (
            <Alert severity="info">Минулого року ще немає: завантажте його, щоб порівняти.</Alert>
          )}
          <Appear key={`${period.from}|${period.to}|${view.subject}`}>
            <YearOverYearCards
              data={current}
              group={view.group}
              onGroupChange={view.setGroup}
              period={period}
            />
          </Appear>
          <Appear order={1}>
            <OverviewYearTops data={current} period={period} />
          </Appear>
          <Appear order={2}>
            <OverviewYearRows
              data={current}
              onShowChart={(row) =>
                setChart({
                  target: { row, subject: view.subject },
                  month: rowChartMonth(row.months, period.to),
                })
              }
              period={period}
              view={view}
            />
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
        month={chart?.month ?? ''}
        onClose={() => setChart(null)}
        target={chart?.target ?? null}
      />
    </Stack>
  );
}
