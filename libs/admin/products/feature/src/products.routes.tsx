import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { AdminProductListItem } from '@admin/products/model';
import type { ReactNode } from 'react';
import type { RouteObject } from 'react-router-dom';

const ProductsPage = lazy(() => import('./pages/products-page'));
const ProductDetailsPage = lazy(() => import('./pages/product-details-page'));

export type AddProductResult = 'saved' | 'volatile' | 'rejected';
export interface ProductsRouteOptions {
  onAddProduct: (productId: number) => AddProductResult;
  /** Hook from the app: whether the signed-in user may change «Показувати на сайті» and see deleted products. */
  useCanEditCatalog?: () => boolean;
  /** The product's site model block from the site models feature («Модель на сайті»). */
  renderSiteModel?: (productId: number) => ReactNode;
  /** «Залишок» in the list with a look by warehouse, from the warehouses feature. */
  renderListStock?: (product: AdminProductListItem) => ReactNode;
  /** «Залишок по складах» and «Ціни» of the product card, from the warehouses and price types features. */
  renderStockAndPrices?: (productId: number) => ReactNode;
  /** The product's block «Склад» from the stock reports (spec admin/reports/003 R-34). */
  renderStock?: (productId: number) => ReactNode;
  /** Header actions of «Каталог товарів» from other features («Завантажити роздрібні ціни»). */
  listActions?: ReactNode;
}

export function createProductsRoutes({
  onAddProduct,
  useCanEditCatalog = () => false,
  renderSiteModel,
  renderListStock,
  renderStockAndPrices,
  renderStock,
  listActions,
}: ProductsRouteOptions): RouteObject[] {
  /** «Показувати на сайті» takes the special action and the edit of «Товари». */
  function useCanEditSite() {
    const canEditCatalog = useCanEditCatalog();
    const { canEdit } = useSectionAccess();
    return { canEditCatalog, canEditSite: canEditCatalog && canEdit };
  }

  function ProductsRoute() {
    const { canEditCatalog, canEditSite } = useCanEditSite();
    return (
      <ProductsPage
        canEditSite={canEditSite}
        canSeeDeleted={canEditCatalog}
        listActions={listActions}
        onAddProduct={onAddProduct}
        renderStock={renderListStock}
      />
    );
  }

  function ProductDetailsRoute() {
    return (
      <ProductDetailsPage
        canEditSite={useCanEditSite().canEditSite}
        onAddProduct={onAddProduct}
        renderSiteModel={renderSiteModel}
        renderStock={renderStock}
        renderStockAndPrices={renderStockAndPrices}
      />
    );
  }

  return [
    { path: 'catalog', element: <ProductsRoute /> },
    { path: 'catalog/:productSlug', element: <ProductDetailsRoute /> },
  ];
}
