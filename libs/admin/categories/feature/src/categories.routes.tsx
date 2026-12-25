import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const CategoriesPage = lazy(() => import('./pages/categories-page'));
const CategoryDetailsPage = lazy(() => import('./pages/category-details-page'));

export interface CategoriesRouteOptions {
  /** Hook from the app: whether the signed-in user may change site names and placement and see deleted rows. */
  useCanEditCatalog: () => boolean;
}

export function createCategoriesRoutes({
  useCanEditCatalog,
}: CategoriesRouteOptions): RouteObject[] {
  /** Category changes take the special action and the section's own edit. */
  function useCanEditCategories() {
    const canEditCatalog = useCanEditCatalog();
    const { canEdit } = useSectionAccess();
    return { canEditCatalog, canEdit: canEditCatalog && canEdit };
  }

  function CategoriesRoute() {
    const { canEdit, canEditCatalog } = useCanEditCategories();
    return <CategoriesPage canEdit={canEdit} canSeeDeleted={canEditCatalog} />;
  }

  function CategoryDetailsRoute() {
    return <CategoryDetailsPage canEdit={useCanEditCategories().canEdit} />;
  }

  return [
    { path: 'categories', element: <CategoriesRoute /> },
    { path: 'categories/:categoryId', element: <CategoryDetailsRoute /> },
  ];
}
