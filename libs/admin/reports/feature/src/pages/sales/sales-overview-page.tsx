import { formatReportPeriod, formatSalesMonth } from '@admin/reports/model';
import { Appear, OverviewFigures } from '@admin/reports/ui';
import { AdminPageHeader } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { OverviewBuyers } from '../../components/overview/month/overview-buyers';
import { OverviewDrivers } from '../../components/overview/month/overview-drivers';
import { OverviewTrend } from '../../components/overview/month/overview-trend';
import { BaseSelect } from '../../components/period/base-select';
import { MonthPicker } from '../../components/period/month-picker';
import { reportErrorMessage } from '../../errors/report-error-message';
import { useSalesOverview } from '../../hooks/overview/use-sales-overview';

/** «Огляд»: the month in dollars at a glance (concept A with the line chart of B, backend R-14). */
export function SalesOverviewPage() {
  const view = useSalesOverview();
  const { data, error, isError, isFetching, refetch } = view.overview;
  const noMonths = !view.monthsLoading && !view.monthsError && view.months.length === 0;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Огляд продажів" />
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
