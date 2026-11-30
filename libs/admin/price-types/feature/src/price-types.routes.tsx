import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const PriceTypesPage = lazy(() => import('./pages/price-types-page'));

export interface PriceTypesRouteOptions {
  /** Hook from the app: whether the signed-in user may change a price type's currency (Manager, Admin). */
  useCanEditPriceTypes: () => boolean;
}

/** Every staff role reads the list; only managers and administrators change a currency. */
export function createPriceTypesRoutes({
  useCanEditPriceTypes,
}: PriceTypesRouteOptions): RouteObject[] {
  function PriceTypesRoute() {
    return <PriceTypesPage canEdit={useCanEditPriceTypes()} />;
  }
  return [{ path: 'price-types', element: <PriceTypesRoute /> }];
}
