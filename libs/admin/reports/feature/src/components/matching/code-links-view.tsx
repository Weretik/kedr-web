import { Appear, CodeLinkPanel, CodeLinksTable, MatchingCards } from '@admin/reports/ui';
import { SectionCard, NoticeSnackbar } from '@admin/shared/ui';
import { Alert, Stack, TextField, Typography } from '@mui/material';

import { InsightPagination } from '../insights/insight-pagination';
import { InsightRequestState } from '../insights/insight-request-state';

import type { useCodeLinks } from '../../hooks/stock-checks/use-code-links';

/** «Продажі без пари» (spec admin/reports/003 R-37, concept 13). */
export function CodeLinksView({ view }: { view: ReturnType<typeof useCodeLinks> }) {
  const { data, error, isError, refetch } = view.query;
  return (
    <Stack spacing={3}>
      {data ? (
        <Appear>
          <MatchingCards report={data} />
        </Appear>
      ) : null}
      {view.error && !view.other ? <Alert severity="error">{view.error}</Alert> : null}
      <Appear order={1}>
        <SectionCard
          action={
            <TextField
              label="Пошук назви"
              onChange={(event) => view.setSearch(event.target.value)}
              size="small"
              value={view.search}
            />
          }
          title="Назви з продажів, для яких немає товару"
        >
          <Typography color="text.secondary" variant="body2">
            Жовтим — слова, яких немає в назві з продажів. Після «Так, це він» усі продажі цієї
            назви рахуються на цей код.
          </Typography>
          {data && !isError ? (
            <>
              <CodeLinksTable
                onConfirm={view.confirm}
                onNotProduct={view.notProduct}
                onOther={view.openOther}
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
              notFound="Назв без пари немає."
              onRetry={() => void refetch()}
            />
          )}
        </SectionCard>
      </Appear>
      <CodeLinkPanel
        error={view.error}
        onClose={view.closeOther}
        onSave={view.saveOther}
        row={view.other}
        saving={view.pending}
      />
      <NoticeSnackbar message={view.notice} onClose={view.closeNotice} />
    </Stack>
  );
}
