import { RowEditAction } from '@admin/shared/ui';
import { formatQuantity } from '@admin/warehouses/model';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { Box, IconButton, Tooltip } from '@mui/material';

import type { Warehouse } from '@admin/warehouses/model';
import type { GridColDef } from '@mui/x-data-grid';

export interface WarehouseRowActions {
  onView: (warehouse: Warehouse) => void;
  onEdit: (warehouse: Warehouse) => void;
}

const fixed = { filterable: false, disableColumnMenu: true } as const;
const nothing = (
  <Box component="span" sx={{ color: 'text.disabled' }}>
    —
  </Box>
);

/** The 1C name and code, our description, how many products it holds, and the eye and pencil. */
export function warehousesGridColumns(actions: WarehouseRowActions): GridColDef<Warehouse>[] {
  return [
    {
      ...fixed,
      field: 'name',
      headerName: 'Склад з 1С',
      width: 260,
      renderCell: ({ row }) => <Box sx={{ fontWeight: 600, py: 1.75 }}>{row.name}</Box>,
    },
    { ...fixed, field: 'id', headerName: 'Код', width: 120 },
    {
      ...fixed,
      field: 'description',
      flex: 1,
      headerName: 'Опис',
      minWidth: 240,
      sortable: false,
      renderCell: ({ row }) => (
        <Box sx={{ overflowWrap: 'anywhere', py: 1.25, whiteSpace: 'pre-line' }}>
          {row.description || nothing}
        </Box>
      ),
    },
    {
      ...fixed,
      align: 'right',
      field: 'productCount',
      headerAlign: 'right',
      headerName: 'Товарів',
      width: 120,
      renderCell: ({ row }) => (row.productCount ? formatQuantity(row.productCount) : nothing),
    },
    {
      ...fixed,
      align: 'center',
      field: 'actions',
      headerAlign: 'center',
      headerName: 'Дії',
      sortable: false,
      width: 110,
      renderCell: ({ row }) => (
        <>
          <Tooltip title="Переглянути">
            <IconButton
              aria-label={`Переглянути склад ${row.name}`}
              onClick={() => actions.onView(row)}
              size="small"
            >
              <VisibilityOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <RowEditAction
            label={`Редагувати склад ${row.name}`}
            onEdit={() => actions.onEdit(row)}
            title="Редагувати"
          />
        </>
      ),
    },
  ];
}
