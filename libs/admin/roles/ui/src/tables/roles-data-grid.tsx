import { DataGridMessageOverlay } from '@admin/shared/ui';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

import { rolesGridColumns } from './roles-grid.columns';

import type { RoleRowActions } from './roles-grid.columns';
import type { PermissionCatalog, StaffRole } from '@admin/roles/model';

export interface RolesDataGridProps extends RoleRowActions {
  rows: readonly StaffRole[];
  catalog: PermissionCatalog | undefined;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

/** All roles on one page (a handful); no bulk selection, nothing to page. */
export function RolesDataGrid({
  catalog,
  error,
  loading,
  onRetry,
  rows,
  ...actions
}: RolesDataGridProps) {
  return (
    <Box sx={{ minWidth: 0, width: '100%' }}>
      <DataGrid
        columns={rolesGridColumns(catalog, actions)}
        disableRowSelectionOnClick
        getRowHeight={() => 'auto'}
        hideFooter
        loading={loading}
        rows={error ? [] : [...rows]}
        slots={{
          noRowsOverlay: error
            ? () => (
                <DataGridMessageOverlay message="Не вдалося завантажити ролі." onRetry={onRetry} />
              )
            : () => <DataGridMessageOverlay message="Ролей ще немає." />,
        }}
      />
    </Box>
  );
}
