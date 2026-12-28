import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useMemo } from 'react';

import { ProductsBooleanFilterHeader } from '../tables/cells/products-boolean-filter-header';
import { ProductsModelCell } from '../tables/cells/products-model-cell';
import { ProductsViewActionCell } from '../tables/cells/products-view-action-cell';
import { productCategoryPath } from '../tables/grid/product-category-path';
import { productsDataGridColumns } from '../tables/grid/products-data-grid.columns';
import { ProductsStatusFilterHeader } from '../tables/status/products-status-filter-header';

import type { ProductBooleanField } from '../tables/cells/products-boolean-filter-header';
import type { ProductsDataGridProps } from '../tables/grid/products-data-grid.props';
import type { ProductStatusFlags } from '../tables/status/products-status-filter';
import type { AdminProductListItem, ProductCategoryOption } from '@admin/products/model';
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

export interface ProductsGridColumnsOptions {
  categories: readonly ProductCategoryOption[];
  booleanFilters: Partial<Record<ProductBooleanField, boolean>> & ProductStatusFlags;
  onBooleanFilterChange: (field: ProductBooleanField, value: boolean | undefined) => void;
  onStatusFilterChange: ProductsDataGridProps['onStatusFilterChange'];
  onViewProduct: (product: AdminProductListItem) => void;
  onEditProduct?: (product: AdminProductListItem) => void;
  onAddProduct?: (product: AdminProductListItem) => void;
  /** «Без фото»: no price filter. */
  basicFilters: boolean;
  /** Set on the site tabs: «Модель» replaces «Категорія». */
  onOpenModel?: (modelId: number) => void;
  renderStock?: ProductsDataGridProps['renderStock'];
}

/** Static product columns plus the category path, boolean filter headers, and the actions column. */
export function useProductsGridColumns({
  categories,
  booleanFilters,
  onBooleanFilterChange,
  onStatusFilterChange,
  onViewProduct,
  onEditProduct,
  onAddProduct,
  basicFilters,
  onOpenModel,
  renderStock,
}: ProductsGridColumnsOptions) {
  const theme = useTheme();
  const phone = useMediaQuery(theme.breakpoints.down('sm'));
  const categoriesById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  );
  return useMemo<GridColDef<AdminProductListItem>[]>(
    () => [
      ...productsDataGridColumns.map((column) => {
        if (column.field === 'name') return { ...column, minWidth: phone ? 140 : 180 };
        if (column.field === 'category' && onOpenModel)
          return {
            ...column,
            field: 'model',
            headerName: 'Модель',
            minWidth: 100,
            flex: 0,
            width: 110,
            sortable: false,
            valueGetter: (_value: unknown, row: AdminProductListItem) => row.groupId,
            renderCell: ({ row }: GridRenderCellParams<AdminProductListItem>) => (
              <ProductsModelCell modelId={row.groupId} onOpen={onOpenModel} />
            ),
          };
        if (column.field === 'category')
          return {
            ...column,
            type: 'string' as const,
            valueGetter: (_value: unknown, row: AdminProductListItem) =>
              productCategoryPath(row, categoriesById),
            renderCell: ({ value }: GridRenderCellParams<AdminProductListItem>) => (
              <Box sx={{ overflowWrap: 'anywhere', py: 1, whiteSpace: 'normal', width: '100%' }}>
                {value}
              </Box>
            ),
          };
        if (column.field === 'price' && basicFilters) return { ...column, filterable: false };
        if (column.field === 'stock') {
          return {
            ...column,
            renderCell: ({ row, formattedValue }: GridRenderCellParams<AdminProductListItem>) =>
              row.stock > 0 && renderStock ? renderStock(row) : formattedValue,
            renderHeader: () => (
              <ProductsBooleanFilterHeader
                field="hasStock"
                label={column.headerName ?? ''}
                value={booleanFilters.hasStock}
                onChange={onBooleanFilterChange}
              />
            ),
          };
        }
        if (column.field === 'status') {
          return {
            ...column,
            renderHeader: () => (
              <ProductsStatusFilterHeader value={booleanFilters} onChange={onStatusFilterChange} />
            ),
          };
        }
        return column;
      }),
      {
        align: 'center',
        field: 'view',
        headerAlign: 'center',
        headerName: 'Дії',
        sortable: false,
        filterable: false,
        width: 80 + 44 * ((onEditProduct ? 1 : 0) + (onAddProduct ? 1 : 0)),
        renderCell: ({ row }) => (
          <ProductsViewActionCell
            product={row}
            onView={onViewProduct}
            onEdit={onEditProduct}
            onAdd={onAddProduct}
          />
        ),
      },
    ],
    [
      booleanFilters,
      categoriesById,
      onAddProduct,
      onBooleanFilterChange,
      onStatusFilterChange,
      onEditProduct,
      onViewProduct,
      phone,
      basicFilters,
      onOpenModel,
      renderStock,
    ],
  );
}
