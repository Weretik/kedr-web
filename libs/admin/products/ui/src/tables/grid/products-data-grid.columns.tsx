import { formatMoney } from '@admin/shared/money';
import { getGridNumericOperators } from '@mui/x-data-grid';

import { ProductsDataGridNameCell } from '../cells/products-data-grid-name-cell';
import { ProductsDataGridPhotoCell } from '../cells/products-data-grid-photo-cell';
import { ProductsStatusCell } from '../status/products-status-cell';

import type { AdminProductListItem } from '@admin/products/model';
import type { GridColDef } from '@mui/x-data-grid';

const stockFormatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 3 });

export const productsDataGridColumns: readonly GridColDef<AdminProductListItem>[] = [
  {
    field: 'photo',
    filterable: false,
    headerName: 'Фото',
    renderCell: ProductsDataGridPhotoCell,
    sortable: false,
    width: 88,
  },
  { field: 'id', headerName: 'ID', width: 72, filterable: false },
  {
    field: 'name',
    flex: 1,
    headerName: 'Товар',
    minWidth: 180,
    renderCell: ProductsDataGridNameCell,
    valueGetter: (_value, row) => row.nameUk,
    filterable: false,
  },
  {
    field: 'category',
    filterable: false,
    flex: 0.7,
    headerName: 'Категорія',
    minWidth: 160,
  },
  {
    align: 'right',
    field: 'price',
    type: 'number',
    headerAlign: 'right',
    headerName: 'Ціна (роздріб)',
    valueFormatter: (value) => (value == null ? '—' : formatMoney(value, 'UAH')),
    filterOperators: getGridNumericOperators().filter(
      (operator) => operator.value === '>=' || operator.value === '<=' || operator.value === '=',
    ),
    width: 116,
  },
  {
    align: 'right',
    field: 'stock',
    type: 'number',
    filterable: false,
    headerAlign: 'center',
    headerName: 'Залишок',
    sortable: false,
    valueFormatter: (value: number) => stockFormatter.format(value),
    width: 110,
  },
  {
    align: 'center',
    field: 'status',
    filterable: false,
    headerAlign: 'center',
    headerName: 'Статус',
    renderCell: ProductsStatusCell,
    sortable: false,
    width: 190,
  },
];
