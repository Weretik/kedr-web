import { useGetPermissionCatalogQuery, useGetStaffRolesQuery } from '@admin/roles/data-access';
import { RolesDataGrid } from '@admin/roles/ui';
import { AdminPageHeader, NoticeSnackbar } from '@admin/shared/ui';
import AddIcon from '@mui/icons-material/Add';
import { Button, Card, Stack, Typography } from '@mui/material';

import { RolePanels } from '../components/role-panels';
import { useRolePanel } from '../hooks/use-role-panel';

export interface RolesPageProps {
  canEdit: boolean;
  canDelete: boolean;
}

/** «Система → Ролі та доступ»: the roles and their rights; everything is changed in the right panel. */
export function RolesPage({ canDelete, canEdit }: RolesPageProps) {
  const roles = useGetStaffRolesQuery();
  const catalog = useGetPermissionCatalogQuery();
  const panel = useRolePanel();
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          canEdit && (
            <Button onClick={panel.openCreate} startIcon={<AddIcon />} variant="contained">
              Створити роль
            </Button>
          )
        }
        title="Ролі та доступ"
      />
      <Typography color="text.secondary" variant="body2">
        Роль — це набір прав. Для кожного розділу адмінки роль може мати перегляд, редагування та
        видалення, а також окремі дії. Користувачу призначають роль у «Користувачі».
      </Typography>
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <RolesDataGrid
          catalog={catalog.data}
          error={roles.isError || catalog.isError}
          loading={roles.isLoading || catalog.isLoading}
          onEdit={canEdit ? panel.edit : undefined}
          onRetry={() => {
            void roles.refetch();
            void catalog.refetch();
          }}
          onView={panel.view}
          rows={roles.data ?? []}
        />
      </Card>
      {catalog.data && (
        <RolePanels
          canDelete={canDelete}
          canEdit={canEdit}
          catalog={catalog.data}
          panel={panel}
          roles={roles.data ?? []}
        />
      )}
      <NoticeSnackbar message={panel.notice} onClose={panel.clearNotice} />
    </Stack>
  );
}

export default RolesPage;
