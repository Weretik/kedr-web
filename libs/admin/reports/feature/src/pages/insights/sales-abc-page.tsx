import { AdminPageHeader } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { AbcFilters } from '../../components/abc/abc-filters';
import { AbcReport } from '../../components/abc/abc-report';
import { DeviationChartPanel } from '../../components/deviations/deviation-chart-panel';
import { reportErrorMessage } from '../../errors/report-error-message';
import { useSalesAbc } from '../../hooks/abc/use-sales-abc';

/** «ABC і великі покупці» (spec R-21, concept 2-abc): who makes the turnover of the period. */
export function SalesAbcPage() {
  const view = useSalesAbc();
  const { time } = view;
  const { data, error, isError, isFetching, refetch } = view.report;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="ABC і великі покупці" />
      {time.noMonths ? (
        <Alert severity="info">
          Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
        </Alert>
      ) : (
        <AbcFilters
          onSearchChange={view.setSearch}
          onSubjectChange={view.setSubject}
          onYearChange={time.setYear}
          periodLabel={time.label}
          search={view.search}
          subject={view.subject}
          year={time.period?.year ?? 0}
          years={time.years}
        />
      )}
      {time.monthsError ? (
        <Alert action={<Button onClick={time.refetchMonths}>Повторити</Button>} severity="error">
          Не вдалося завантажити список місяців.
        </Alert>
      ) : null}
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(error, 'За цей період ще нічого не завантажено.')}
        </Alert>
      ) : data ? (
        <AbcReport
          chosen={view.chosen}
          fetching={isFetching}
          onChoose={view.setChosen}
          onPageChange={view.setPage}
          onPageSizeChange={view.setPageSize}
          onShowChart={view.showChart}
          page={view.page}
          periodLabel={time.label}
          report={data}
          searching={view.search.trim() !== ''}
        />
      ) : time.period ? (
        <Skeleton height={420} variant="rounded" />
      ) : null}
      <DeviationChartPanel
        base="usual"
        measure="turnover"
        month={time.period?.to ?? ''}
        onClose={view.closeChart}
        target={view.target}
      />
    </Stack>
  );
}
