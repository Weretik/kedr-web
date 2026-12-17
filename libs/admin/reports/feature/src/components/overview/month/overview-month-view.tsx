import { formatReportPeriod, formatSalesMonth } from '@admin/reports/model';
import {
  Appear,
  OverviewFigures,
  PeriodKindToggle,
  ReportToolbar,
  SubjectToggle,
} from '@admin/reports/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';
import { useState } from 'react';

import { OverviewBuyers } from './overview-buyers';
import { OverviewDrivers } from './overview-drivers';
import { OverviewTrend } from './overview-trend';
import { reportErrorMessage } from '../../../errors/report-error-message';
import { useSalesOverview } from '../../../hooks/overview/use-sales-overview';
import { NoMonthsAlert } from '../../insights/no-months-alert';
import { MonthPicker } from '../../period/month-picker';

import type { DeviationSubject, PeriodKind } from '@admin/reports/model';

/** «Огляд» · «За місяць»: the month in dollars at a glance (concept A with the line chart of B, backend R-14). */
export function OverviewMonthView({ onKindChange }: { onKindChange: (kind: PeriodKind) => void }) {
  const view = useSalesOverview();
  const [subject, setSubject] = useState<DeviationSubject>('products');
  const { data, error, isError, isFetching, refetch } = view.overview;
  const noMonths = !view.monthsLoading && !view.monthsError && view.months.length === 0;

  return (
    <Stack spacing={3}>
      <NoMonthsAlert
        monthsError={view.monthsError}
        noMonths={noMonths}
        onRetry={view.refetchMonths}
      />
      {noMonths ? null : (
        <ReportToolbar>
          <PeriodKindToggle onChange={onKindChange} value="month" />
          <MonthPicker month={view.month} months={view.months} onChange={view.setMonth} />
          <SubjectToggle onChange={setSubject} value={subject} />
        </ReportToolbar>
      )}
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(error, 'Цей місяць ще не завантажено.')}
        </Alert>
      ) : null}
      {data && !isError ? (
        <Stack
          key={data.month}
          spacing={3}
          sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 200ms' }}
        >
          {data.isWholeMonth ? null : (
            <Alert severity="info">
              {formatSalesMonth(data.month)} ще не повний (
              {formatReportPeriod(data.periodFrom, data.periodTo)}): порівнюємо з тією самою
              кількістю днів.
            </Alert>
          )}
          {[OverviewFigures, OverviewTrend].map((Block, order) => (
            <Appear key={order} order={order}>
              <Block overview={data} />
            </Appear>
          ))}
          <Appear order={2}>
            <OverviewDrivers overview={data} subject={subject} />
          </Appear>
          <Appear order={3}>
            <OverviewBuyers overview={data} />
          </Appear>
        </Stack>
      ) : view.month && !isError ? (
        <Skeleton height={420} variant="rounded" />
      ) : null}
    </Stack>
  );
}
