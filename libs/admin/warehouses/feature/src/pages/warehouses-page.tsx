import { AdminPageHeader, NoticeSnackbar, OneCSyncNote, SearchField } from '@admin/shared/ui';
import { useGetWarehousesQuery } from '@admin/warehouses/data-access';
import { filterWarehouses } from '@admin/warehouses/model';
import { WarehousePanel, WarehousesDataGrid } from '@admin/warehouses/ui';
import { Box, Card, Stack } from '@mui/material';
import { useState } from 'react';

import { useWarehousePanel } from '../hooks/use-warehouse-panel';

/** «Склади»: the 1C warehouses with our own description, edited in the right panel. */
export function WarehousesPage({ canEdit }: { canEdit: boolean }) {
  const list = useGetWarehousesQuery();
  const [search, setSearch] = useState('');
  const panel = useWarehousePanel();
  const current = panel.panel;
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={list.data ? <OneCSyncNote syncedAt={list.data.syncedAt} /> : undefined}
        title="Склади"
      />
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <Box sx={{ maxWidth: 420, p: 2 }}>
          <SearchField fullWidth label="Пошук складу" onChange={setSearch} value={search} />
        </Box>
        <WarehousesDataGrid
          error={list.isError}
          loading={list.isLoading}
          onEdit={panel.edit}
          onRetry={() => void list.refetch()}
          onView={panel.view}
          rows={filterWarehouses(list.data?.items ?? [], search)}
          searching={Boolean(search.trim())}
        />
      </Card>
      {current && (
        <WarehousePanel
          canEdit={canEdit}
          error={panel.error}
          key={`${current.warehouse.id}-${current.mode}`}
          mode={current.mode}
          onClose={panel.close}
          onEdit={() => panel.edit(current.warehouse)}
          onSave={(description) => void panel.save(description)}
          saving={panel.saving}
          warehouse={current.warehouse}
        />
      )}
      <NoticeSnackbar message={panel.notice} onClose={panel.clearNotice} />
    </Stack>
  );
}

export default WarehousesPage;
