import { formatReportPeriod, formatSalesMonth } from '@admin/reports/model';
import { Appear, OverviewFigures } from '@admin/reports/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

<<<<<<<< HEAD:libs/admin/reports/feature/src/components/overview/month/overview-month-view.tsx
import { OverviewBuyers } from './overview-buyers';
import { OverviewDrivers } from './overview-drivers';
import { OverviewTrend } from './overview-trend';
import { reportErrorMessage } from '../../../errors/report-error-message';
import { useSalesOverview } from '../../../hooks/overview/use-sales-overview';
import { BaseSelect } from '../../period/base-select';
import { MonthPicker } from '../../period/month-picker';
========
import { OverviewBuyers } from '../../components/overview/overview-buyers';
import { OverviewDrivers } from '../../components/overview/overview-drivers';
import { OverviewTrend } from '../../components/overview/overview-trend';
import { BaseSelect } from '../../components/period/base-select';
import { MonthPicker } from '../../components/period/month-picker';
import { reportErrorMessage } from '../../errors/report-error-message';
import { useSalesOverview } from '../../hooks/overview/use-sales-overview';
>>>>>>>> work/front-b:libs/admin/reports/feature/src/pages/sales/sales-overview-page.tsx

/** «Огляд» · «За місяць»: the month in dollars at a glance (concept A with the line chart of B, backend R-14). */
export function OverviewMonthView() {
  const view = useSalesOverview();
  const { data, error, isError, isFetching, refetch } = view.overview;
  const noMonths = !view.monthsLoading && !view.monthsError && view.months.length === 0;

  return (
    <Stack spacing={3}>
      {noMonths ? (
        <Alert severity="info">
          Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
        </Alert>
      ) : (
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ alignItems: { md: 'center' } }}
        >
          <MonthPicker month={view.month} months={view.months} onChange={view.setMonth} />
          <BaseSelect onChange={view.setBase} value={view.base} />
        </Stack>
      )}
      {view.monthsError ? (
        <Alert action={<Button onClick={view.refetchMonths}>Повторити</Button>} severity="error">
          Не вдалося завантажити список місяців.
        </Alert>
      ) : null}
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(
            error,
            view.base === 'lastYear'
              ? 'Того самого місяця минулого року ще немає: завантажте минулий рік.'
              : 'Цей місяць ще не завантажено.',
          )}
        </Alert>
      ) : null}
      {data && !isError ? (
        <Stack
          key={`${data.month}|${view.base}`}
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
          {[OverviewFigures, OverviewTrend, OverviewDrivers, OverviewBuyers].map((Block, order) => (
            <Appear key={order} order={order}>
              <Block overview={data} />
            </Appear>
          ))}
        </Stack>
      ) : view.month && !isError ? (
        <Skeleton height={420} variant="rounded" />
      ) : null}
    </Stack>
  );
}
