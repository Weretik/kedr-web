import { DataGridMessageOverlay } from '@admin/shared/ui';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

import { priceTypesGridColumns } from './price-types-grid.columns';

import type { PriceTypeRowActions } from './price-types-grid.columns';
import type { PriceType } from '@admin/price-types/model';

export interface PriceTypesDataGridProps extends PriceTypeRowActions {
  rows: readonly PriceType[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

/** All price types on one page (1C has about fifteen); no bulk selection, nothing to page. */
export function PriceTypesDataGrid({
  rows,
  loading,
  error,
  onRetry,
  ...actions
}: PriceTypesDataGridProps) {
  return (
    <Box sx={{ minWidth: 0, width: '100%' }}>
      <DataGrid
        columns={priceTypesGridColumns(actions)}
        disableRowSelectionOnClick
        hideFooter
        loading={loading}
        rows={error ? [] : [...rows]}
        slots={{
          noRowsOverlay: error
            ? () => (
                <DataGridMessageOverlay
                  message="Не вдалося завантажити типи цін."
                  onRetry={onRetry}
                />
              )
            : () => <DataGridMessageOverlay message="Типів цін ще немає. Вони приходять з 1С." />,
        }}
      />
    </Box>
  );
}
