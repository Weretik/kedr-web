import { DataGridMessageOverlay } from '@admin/shared/ui';
import { DataGrid } from '@mui/x-data-grid';

import { employeesGridColumns } from './employees-grid.columns';

import type { EmployeeUserActions } from './employees-grid.columns';
import type { OneCEmployee } from '@admin/one-c-employees/model';

interface EmployeesDataGridProps {
  rows: readonly OneCEmployee[];
  loading: boolean;
  error: boolean;
  /** Set while a search is typed: an empty list then means «nobody found». */
  searching: boolean;
  /** Missing when the signed-in role may not add admin users. */
  users?: EmployeeUserActions;
  onRetry: () => void;
}

/** All 1C employees in one scrolling table; there are some dozens. */
export function EmployeesDataGrid({
  rows,
  loading,
  error,
  searching,
  users,
  onRetry,
}: EmployeesDataGridProps) {
  const emptyMessage = searching
    ? 'Співробітників за цим пошуком немає.'
    : 'Співробітників ще немає. Вони приходять з 1С.';
  return (
    <DataGrid
      columns={employeesGridColumns(users)}
      disableRowSelectionOnClick
      hideFooter
      loading={loading}
      rows={error ? [] : rows}
      slots={{
        noRowsOverlay: () =>
          error ? (
            <DataGridMessageOverlay
              message="Не вдалося завантажити співробітників."
              onRetry={onRetry}
            />
          ) : (
            <DataGridMessageOverlay message={emptyMessage} />
          ),
      }}
    />
  );
}
