import { Appear, LinkNamePanel, NameLinksTable } from '@admin/reports/ui';
import { AdminPageHeader, NoticeSnackbar, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Pagination, Skeleton, Stack, Typography } from '@mui/material';

import { NameLinksFilters } from '../../components/sales-data/name-links-filters';
import { useLinkName } from '../../hooks/links/use-link-name';
import { nameLinksPageSize, useNameLinks } from '../../hooks/links/use-name-links';

/** «Звʼязки назв»: report names that found no admin product or client, linked by hand once (R-8). */
export function NameLinksPage() {
  const view = useNameLinks();
  const panel = useLinkName(view.kind);
  const { data, isError, isFetching, refetch } = view.links;
  const pages = data ? Math.ceil(data.total / nameLinksPageSize) : 0;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Звʼязки назв" />
      <Typography color="text.secondary" variant="body2">
        У звіті 1С немає кодів, тому назви зі звіту звʼязуються з товарами та клієнтами адмінки за
        назвою. Те, що не знайшлося само, звʼяжіть тут один раз — звʼязок запамʼятається.
      </Typography>
      <NameLinksFilters
        kind={view.kind}
        onKindChange={view.changeKind}
        onOnlyUnlinkedChange={view.changeOnlyUnlinked}
        onSearchChange={view.changeSearch}
        onlyUnlinked={view.onlyUnlinked}
        search={view.search}
      />
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          Не вдалося завантажити назви.
        </Alert>
      ) : !data ? (
        <Skeleton height={240} variant="rounded" />
      ) : (
        <SectionCard title={`Назв: ${data.total}`} sx={{ opacity: isFetching ? 0.6 : 1 }}>
          {data.items.length === 0 ? (
            <Typography color="text.secondary" variant="body2">
              {view.onlyUnlinked ? 'Усі назви звʼязано.' : 'Назв не знайдено.'}
            </Typography>
          ) : (
            <Appear key={`${view.kind}|${view.page}`}>
              <NameLinksTable kind={view.kind} onLink={panel.open} rows={data.items} />
            </Appear>
          )}
          {pages > 1 ? (
            <Pagination
              count={pages}
              onChange={(_event, value) => view.setPage(value)}
              page={view.page}
              sx={{ mt: 2 }}
            />
          ) : null}
        </SectionCard>
      )}
      <LinkNamePanel
        candidates={panel.candidates}
        error={panel.error}
        kind={view.kind}
        loading={panel.loading}
        onClose={panel.close}
        onMarkNotInAdmin={() => void panel.markNotInAdmin()}
        onSave={() => void panel.save()}
        onSearchChange={panel.setSearch}
        onSelect={panel.setSelected}
        row={panel.row}
        saving={panel.saving}
        search={panel.search}
        selected={panel.selected}
      />
      <NoticeSnackbar message={panel.notice} onClose={panel.clearNotice} />
    </Stack>
  );
}
