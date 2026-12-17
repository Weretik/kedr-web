import { Appear, CodesTable } from '@admin/reports/ui';
import { NoticeSnackbar, SectionCard } from '@admin/shared/ui';
import { Alert, Stack, TextField, Typography } from '@mui/material';

import { InsightPagination } from '../insights/insight-pagination';
import { InsightRequestState } from '../insights/insight-request-state';

import type { useCodesWithoutProduct } from '../../hooks/stock-checks/use-codes-without-product';

/** «Коди без товару» (spec admin/reports/003 R-37, concept 14). */
export function CodesView({ view }: { view: ReturnType<typeof useCodesWithoutProduct> }) {
  const { data, error, isError, refetch } = view.query;
  return (
    <Stack spacing={3}>
      <Appear>
        <Alert severity="info">
          Код є в русі товарів, а товару з таким кодом у «Каталог → Товари» немає — зазвичай це
          новий товар 1С, який ще не прийшов обміном каталогу.
        </Alert>
      </Appear>
      <Appear order={1}>
        <SectionCard
          action={
            <TextField
              label="Пошук коду або назви"
              onChange={(event) => view.setSearch(event.target.value)}
              size="small"
              value={view.search}
            />
          }
          title="Нові коди з руху товарів"
        >
          <Typography color="text.secondary" variant="body2">
            Спочатку новіші. «Не потрібен» — прибрати зі списку (наприклад, стенди, каталоги).
          </Typography>
          {view.error ? <Alert severity="error">{view.error}</Alert> : null}
          {data && !isError ? (
            <>
              <CodesTable
                blinkCount={view.page === 1 ? 3 : 0}
                onHide={view.hide}
                pending={view.pending}
                rows={data.items}
              />
              <InsightPagination
                onPageChange={view.setPage}
                onPageSizeChange={view.setPageSize}
                page={view.page}
                pageSize={view.pageSize}
                total={data.total}
              />
            </>
          ) : (
            <InsightRequestState
              error={error}
              isError={isError}
              notFound="Усі коди є в каталозі."
              onRetry={() => void refetch()}
            />
          )}
        </SectionCard>
      </Appear>
      <NoticeSnackbar message={view.notice} onClose={view.closeNotice} />
    </Stack>
  );
}
