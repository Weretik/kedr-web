import { DataGridMessageOverlay } from '@admin/shared/ui';
import { DataGrid } from '@mui/x-data-grid';

import { warehousesGridColumns } from './warehouses-grid.columns';

import type { WarehouseRowActions } from './warehouses-grid.columns';
import type { Warehouse } from '@admin/warehouses/model';

interface WarehousesDataGridProps extends WarehouseRowActions {
  rows: readonly Warehouse[];
  loading: boolean;
  error: boolean;
  /** Set while a search is typed: an empty list then means «nothing found». */
  searching: boolean;
  onRetry: () => void;
}

/** All warehouses on one page (1C has about twenty). */
export function WarehousesDataGrid({
  rows,
  loading,
  error,
  searching,
  onRetry,
  ...actions
}: WarehousesDataGridProps) {
  const emptyMessage = searching
    ? 'Складів за цим пошуком немає.'
    : 'Складів ще немає. Вони приходять з 1С.';
  return (
    <DataGrid
      columns={warehousesGridColumns(actions)}
      disableRowSelectionOnClick
      getEstimatedRowHeight={() => 56}
      getRowHeight={() => 'auto'}
      hideFooter
      loading={loading}
      rows={error ? [] : rows}
      slots={{
        noRowsOverlay: () =>
          error ? (
            <DataGridMessageOverlay message="Не вдалося завантажити склади." onRetry={onRetry} />
          ) : (
            <DataGridMessageOverlay message={emptyMessage} />
          ),
      }}
    />
  );
}
