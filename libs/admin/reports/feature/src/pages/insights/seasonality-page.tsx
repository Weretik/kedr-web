import { dataYearsLabel } from '@admin/reports/model';
import { AdminPageHeader } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { SeasonFilters } from '../../components/seasonality/season-filters';
import { SeasonReport } from '../../components/seasonality/season-report';
import { reportErrorMessage } from '../../errors/report-error-message';
import { useSeasonality } from '../../hooks/insights/use-seasonality';

/** «Сезонність» (spec R-22, concept 4-season): when each product sells best over the year. */
export function SeasonalityPage() {
  const view = useSeasonality();
  const { data, error, isError, isFetching, refetch } = view.report;
  const dataYears = data ? dataYearsLabel(data.firstMonth, data.lastMonth) : '';

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Сезонність" />
      <SeasonFilters
        dataYears={dataYears}
        onSearchChange={view.setSearch}
        onViewChange={view.setView}
        search={view.search}
        view={view.view}
      />
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(error, 'Ще немає жодного місяця.')}
        </Alert>
      ) : !data ? (
        <Skeleton height={420} variant="rounded" />
      ) : !data.enoughData ? (
        <Alert severity="info">
          Для сезонності потрібен повний рік: завантажте продажі хоча б за 12 місяців.
        </Alert>
      ) : (
        <SeasonReport
          dataYears={dataYears}
          fetching={isFetching}
          onPageChange={view.setPage}
          onPageSizeChange={view.setPageSize}
          page={view.page}
          report={data}
          searching={view.search.trim() !== ''}
          view={view.view}
        />
      )}
    </Stack>
  );
}
