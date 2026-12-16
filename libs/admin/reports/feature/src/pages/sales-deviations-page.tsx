import { AdminPageHeader } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { DeviationFilters } from '../components/deviation-filters';
import { DeviationSections } from '../components/deviation-sections';
import { reportErrorMessage } from '../errors/report-error-message';
import { useSalesDeviations } from '../hooks/sales/use-sales-deviations';

/** «Провисання та понаднормові продажі» of one month (spec reports/001 R-6, R-7). */
export function SalesDeviationsPage() {
  const view = useSalesDeviations();
  const { data, error, isError, isFetching, refetch } = view.deviations;
  const noMonths = !view.monthsLoading && !view.monthsError && view.months.length === 0;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Провисання та понаднормові продажі" />
      {noMonths ? (
        <Alert severity="info">
          Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
        </Alert>
      ) : (
        <DeviationFilters
          measure={view.measure}
          month={view.month}
          months={view.months}
          onMeasureChange={view.setMeasure}
          onMonthChange={view.setMonth}
          onThresholdChange={view.setThreshold}
          threshold={view.threshold}
          thresholdIssue={view.thresholdIssue}
        />
      )}
      {view.monthsError ? (
        <Alert action={<Button onClick={view.refetchMonths}>Повторити</Button>} severity="error">
          Не вдалося завантажити список місяців.
        </Alert>
      ) : null}
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(error, 'Цей місяць ще не завантажено.')}
        </Alert>
      ) : null}
      {data && !isError ? (
        <Stack sx={{ opacity: isFetching ? 0.6 : 1 }}>
          <DeviationSections report={data} />
        </Stack>
      ) : view.month && !isError && !view.thresholdIssue ? (
        <Skeleton height={320} variant="rounded" />
      ) : null}
    </Stack>
  );
}
