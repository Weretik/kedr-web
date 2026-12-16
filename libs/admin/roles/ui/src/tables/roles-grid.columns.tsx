import { opensNoSection, roleAccessSummary } from '@admin/roles/model';
import { RowEditAction } from '@admin/shared/ui';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { IconButton, Stack, Tooltip, Typography } from '@mui/material';

import type { PermissionCatalog, StaffRole } from '@admin/roles/model';
import type { GridColDef } from '@mui/x-data-grid';

export interface RoleRowActions {
  onView: (role: StaffRole) => void;
  /** Missing when the signed-in role may not change roles. */
  onEdit?: (role: StaffRole) => void;
}

const fixed = { filterable: false, disableColumnMenu: true, sortable: false } as const;

const twoLines = { display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 1 };

/** Роль with its description, Доступ by menu block (a role without rights is flagged), Користувачів, Дії. */
export function rolesGridColumns(
  catalog: PermissionCatalog | undefined,
  actions: RoleRowActions,
): GridColDef<StaffRole>[] {
  return [
    {
      ...fixed,
      field: 'title',
      headerName: 'Роль',
      flex: 1,
      minWidth: 220,
      renderCell: ({ row }) => (
        <Stack sx={twoLines}>
          <Typography sx={{ fontWeight: 600 }} variant="body2">
            {row.title}
          </Typography>
          {row.description && (
            <Typography color="text.secondary" noWrap variant="caption">
              {row.description}
            </Typography>
          )}
        </Stack>
      ),
    },
    {
      ...fixed,
      field: 'permissions',
      headerName: 'Доступ',
      flex: 1,
      minWidth: 220,
      renderCell: ({ row }) => (
        <Stack sx={twoLines}>
          <Typography noWrap variant="body2">
            {catalog ? roleAccessSummary(row.permissions, row.isLocked, catalog) : ''}
          </Typography>
          {opensNoSection(row.permissions, row.isLocked) && (
            <Typography color="error" variant="caption">
              Немає жодного права: користувач побачить порожню адмінку
            </Typography>
          )}
        </Stack>
      ),
    },
    { ...fixed, field: 'userCount', headerName: 'Користувачів', type: 'number', width: 130 },
    {
      ...fixed,
      align: 'center',
      field: 'actions',
      headerAlign: 'center',
      headerName: 'Дії',
      width: 110,
      renderCell: ({ row }) => (
        <Stack
          direction="row"
          sx={{ alignItems: 'center', height: '100%', justifyContent: 'center' }}
        >
          <Tooltip title="Переглянути">
            <IconButton
              aria-label={`Переглянути роль ${row.title}`}
              onClick={() => actions.onView(row)}
              size="small"
            >
              <VisibilityOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {actions.onEdit && !row.isLocked && (
            <RowEditAction
              label={`Редагувати роль ${row.title}`}
              onEdit={() => actions.onEdit?.(row)}
              title="Редагувати"
            />
          )}
        </Stack>
      ),
    },
  ];
}
