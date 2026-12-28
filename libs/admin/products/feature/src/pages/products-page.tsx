import { ProductsDataGrid } from '@admin/products/ui';
import { NoticeSnackbar } from '@admin/shared/ui';
import { Alert, Card, Stack, Tab, Tabs } from '@mui/material';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ProductEditPanel } from '../components/editing/product-edit-panel';
import { ProductExportButton } from '../components/export/product-export-button';
import { DeletedProductsPanel } from '../components/list/deleted-products-panel';
import { ProductsPageToolbar } from '../components/list/products-page-toolbar';
import { useProductEditPanel } from '../hooks/editing/use-product-edit-panel';
import { useProductsListData } from '../hooks/list/use-products-list-data';
import { useProductsListState } from '../hooks/list/use-products-list-state';
import { addProductFeedback } from '../model/add-product-feedback';
import { toProductsGridFilterModel } from '../model/products-grid-filters';
import { productsListEmptyMessages } from '../model/products-url-state';

import type { AddProductFeedback } from '../model/add-product-feedback';
import type { ProductsListMode } from '../model/products-url-state';
import type { AddProductResult } from '../products.routes';
import type { AdminProductListItem } from '@admin/products/model';
import type { ReactNode } from 'react';

export function ProductsPage({
  canEditSite = false,
  canSeeDeleted = false,
  listActions,
  onAddProduct,
  renderStock,
}: {
  canEditSite?: boolean;
  canSeeDeleted?: boolean;
  /** Header actions another feature gives through the app, such as «Завантажити роздрібні ціни». */
  listActions?: ReactNode;
  onAddProduct?: (productId: number) => AddProductResult;
  renderStock?: (product: AdminProductListItem) => ReactNode;
}) {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState<AddProductFeedback | null>(null);
  const editPanel = useProductEditPanel();
  const list = useProductsListState(canSeeDeleted);
  const { activeQuery, categoriesQuery, rowCount } = useProductsListData(list.mode, list.urlState);
  const { currentQuery, mode, search } = list;
  const basicFilters = mode === 'missing' || mode === 'siteMissing';

  const viewProduct = useCallback(
    (product: AdminProductListItem) => {
      if (!product.productSlug.trim()) return;
      navigate(`/catalog/${encodeURIComponent(product.productSlug)}${search ? `?${search}` : ''}`);
    },
    [navigate, search],
  );

  const openModel = useCallback(
    (modelId: number) => navigate(`/site-models/${modelId}`),
    [navigate],
  );

  return (
    <Stack component="section" spacing={3}>
      <ProductsPageToolbar
        actions={
          <>
            {listActions}
            <ProductExportButton
              categoriesQuery={categoriesQuery}
              categoryId={currentQuery.categoryId}
            />
          </>
        }
      />
      {feedback && (
        <Alert onClose={() => setFeedback(null)} severity={feedback.severity}>
          {feedback.message}
        </Alert>
      )}
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <Tabs
          aria-label="Режим списку товарів"
          onChange={(_event, value: ProductsListMode) => list.changeMode(value)}
          sx={{ borderBottom: 1, borderColor: 'divider', px: { xs: 1, sm: 3 } }}
          value={mode}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Усі товари" value="all" />
          <Tab label="Без фото" value="missing" />
          <Tab label="На сайті" value="site" />
          <Tab label="На сайті без фото" value="siteMissing" />
          {canSeeDeleted ? <Tab label="Видалені" value="deleted" /> : null}
        </Tabs>
        {mode === 'deleted' ? (
          <DeletedProductsPanel
            onQueryChange={list.changeDeletedQuery}
            query={list.urlState.deletedQuery}
          />
        ) : (
          <ProductsDataGrid
            categories={categoriesQuery.data ?? []}
            categoryId={currentQuery.categoryId}
            categoriesLoading={categoriesQuery.isFetching}
            categoriesError={categoriesQuery.isError}
            basicFilters={basicFilters}
            onOpenModel={mode === 'site' || mode === 'siteMissing' ? openModel : undefined}
            booleanFilters={currentQuery}
            filterModel={toProductsGridFilterModel(currentQuery, basicFilters)}
            emptyMessage={productsListEmptyMessages[mode]}
            errorMessage={activeQuery.isError ? 'Не вдалося завантажити товари.' : undefined}
            loading={activeQuery.isLoading || activeQuery.isFetching}
            onFilterChange={list.changeFilters}
            onBooleanFilterChange={list.changeBooleanFilter}
            onStatusFilterChange={list.changeStatusFilter}
            onCategoryChange={list.changeCategory}
            onPageChange={list.changePage}
            onPageSizeChange={list.changePageSize}
            onRetry={activeQuery.refetch}
            onSortChange={list.changeSort}
            onEditProduct={editPanel.edit}
            onViewProduct={viewProduct}
            onAddProduct={
              onAddProduct
                ? (product) => setFeedback(addProductFeedback(onAddProduct(product.id)))
                : undefined
            }
            renderStock={renderStock}
            page={currentQuery.page - 1}
            pageSize={currentQuery.pageSize}
            rowCount={rowCount}
            rows={activeQuery.data?.items ?? []}
            sort={currentQuery.sort}
          />
        )}
      </Card>
      <ProductEditPanel
        canEditSite={canEditSite}
        onClose={editPanel.close}
        onSlugChanged={editPanel.slugChanged}
        open={editPanel.open}
        product={editPanel.product}
      />
      <NoticeSnackbar message={editPanel.notice} onClose={editPanel.clearNotice} />
    </Stack>
  );
}

export default ProductsPage;
