import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const PriceTypesPage = lazy(() => import('./pages/price-types-page'));

/** A role with `catalog.price-types:edit` changes a currency; the others only read the list. */
function PriceTypesRoute() {
  return <PriceTypesPage canEdit={useSectionAccess().canEdit} />;
}

export const priceTypesRoutes: RouteObject[] = [
  { path: 'price-types', element: <PriceTypesRoute /> },
];
