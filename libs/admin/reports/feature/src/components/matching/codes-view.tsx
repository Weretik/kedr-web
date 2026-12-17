import { Appear, CodesTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Stack, TextField } from '@mui/material';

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
          {data && !isError ? (
            <>
              <CodesTable blinkCount={view.page === 1 ? 3 : 0} rows={data.items} />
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
    </Stack>
  );
}
