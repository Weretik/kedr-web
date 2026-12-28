import type { ProductBooleanField } from '../cells/products-boolean-filter-header';
import type {
  ProductStatusFilterChange,
  ProductStatusFlags,
} from '../status/products-status-filter';
import type {
  AdminProductListItem,
  ProductCategoryOption,
  ProductsListSort,
} from '@admin/products/model';
import type { GridFilterModel } from '@mui/x-data-grid';
import type { ReactNode } from 'react';

/** Inputs of the products grid: server paging, sorting and filters. */
export interface ProductsDataGridProps {
  categories?: readonly ProductCategoryOption[];
  categoryId?: number;
  categoriesLoading?: boolean;
  categoriesError?: boolean;
  emptyMessage?: string;
  errorMessage?: string;
  booleanFilters: Partial<Record<ProductBooleanField, boolean>> & ProductStatusFlags;
  filterModel: GridFilterModel;
  loading: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onFilterChange: (model: GridFilterModel) => void;
  onBooleanFilterChange: (field: ProductBooleanField, value: boolean | undefined) => void;
  /** «Статус» header filter: availability, sale and novelty set together. */
  onStatusFilterChange: (flags: ProductStatusFilterChange) => void;
  onCategoryChange?: (categoryId: number | undefined) => void;
  onRetry: () => void;
  onSortChange: (sort: ProductsListSort) => void;
  onViewProduct: (product: AdminProductListItem) => void;
  onEditProduct?: (product: AdminProductListItem) => void;
  onAddProduct?: (product: AdminProductListItem) => void;
  page: number;
  pageSize: number;
  rowCount: number;
  rows: readonly AdminProductListItem[];
  sort: ProductsListSort;
  /** «Без фото»: no price filter and no filter panel. */
  basicFilters?: boolean;
  sortable?: boolean;
  /** «На сайті»: the «Модель» column (model ID as a link) replaces «Категорія». */
  onOpenModel?: (modelId: number) => void;
  /** «Залишок» of a product in stock, such as a button that shows it by warehouse; a plain number without it. */
  renderStock?: (product: AdminProductListItem) => ReactNode;
}
