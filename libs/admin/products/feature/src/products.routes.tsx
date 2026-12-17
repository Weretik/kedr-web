import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { ReactNode } from 'react';
import type { RouteObject } from 'react-router-dom';

const ProductsPage = lazy(() => import('./pages/products-page'));
const ProductDetailsPage = lazy(() => import('./pages/product-details-page'));

export type AddProductResult = 'saved' | 'volatile' | 'rejected';
export interface ProductsRouteOptions {
  onAddProduct: (productId: number) => AddProductResult;
  /** Hook from the app: whether the signed-in user may change addresses and see deleted products. */
  useCanEditCatalog?: () => boolean;
  /** The product's site model block from the site models feature («Модель на сайті»). */
  renderSiteModel?: (productId: number) => ReactNode;
  /** The product's block «Склад» from the stock reports (spec admin/reports/003 R-34). */
  renderStock?: (productId: number) => ReactNode;
  /** Header actions of «Каталог товарів» from other features («Завантажити роздрібні ціни»). */
  listActions?: ReactNode;
}

export function createProductsRoutes({
  onAddProduct,
  useCanEditCatalog = () => false,
  renderSiteModel,
  renderStock,
  listActions,
}: ProductsRouteOptions): RouteObject[] {
  /** A product address takes the special action and the edit of «Товари». */
  function useCanEditSlug() {
    const canEditCatalog = useCanEditCatalog();
    const { canEdit } = useSectionAccess();
    return { canEditCatalog, canEditSlug: canEditCatalog && canEdit };
  }

  function ProductsRoute() {
    const { canEditCatalog, canEditSlug } = useCanEditSlug();
    return (
      <ProductsPage
        canEditSlug={canEditSlug}
        canSeeDeleted={canEditCatalog}
        listActions={listActions}
        onAddProduct={onAddProduct}
      />
    );
  }

  function ProductDetailsRoute() {
    return (
      <ProductDetailsPage
        canEditSlug={useCanEditSlug().canEditSlug}
        onAddProduct={onAddProduct}
        renderSiteModel={renderSiteModel}
        renderStock={renderStock}
      />
    );
  }

  return [
    { path: 'catalog', element: <ProductsRoute /> },
    { path: 'catalog/:productSlug', element: <ProductDetailsRoute /> },
  ];
}
