import { CurrencyPill, RowEditAction } from '@admin/shared/ui';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { IconButton, Stack, Tooltip } from '@mui/material';

import type { PriceType } from '@admin/price-types/model';
import type { GridColDef } from '@mui/x-data-grid';

export interface PriceTypeRowActions {
  onView: (priceType: PriceType) => void;
  /** Missing when the signed-in role may not change price types. */
  onEdit?: (priceType: PriceType) => void;
}

const fixed = { filterable: false, disableColumnMenu: true } as const;

/** ID, name from 1C, currency, and the eye and pencil of the right panel. */
export function priceTypesGridColumns(actions: PriceTypeRowActions): GridColDef<PriceType>[] {
  return [
    { ...fixed, field: 'id', headerName: 'ID', type: 'number', width: 90 },
    { ...fixed, field: 'name', headerName: 'Назва', flex: 1, minWidth: 220 },
    {
      ...fixed,
      field: 'currency',
      headerName: 'Валюта',
      minWidth: 120,
      renderCell: ({ row }) => <CurrencyPill currency={row.currency} />,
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
        <Stack
          direction="row"
          sx={{ alignItems: 'center', height: '100%', justifyContent: 'center' }}
        >
          <Tooltip title="Переглянути">
            <IconButton
              aria-label={`Переглянути тип ціни ${row.name}`}
              onClick={() => actions.onView(row)}
              size="small"
            >
              <VisibilityOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {actions.onEdit && (
            <RowEditAction
              label={`Редагувати тип ціни ${row.name}`}
              onEdit={() => actions.onEdit?.(row)}
              title="Редагувати"
            />
          )}
        </Stack>
      ),
    },
  ];
}
