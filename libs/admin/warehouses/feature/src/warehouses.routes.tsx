import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const WarehousesPage = lazy(() => import('./pages/warehouses-page'));

/** A role with `catalog.warehouses:edit` writes descriptions; the others only read the list. */
function WarehousesRoute() {
  return <WarehousesPage canEdit={useSectionAccess().canEdit} />;
}

export const warehousesRoutes: RouteObject[] = [
  { path: 'warehouses', element: <WarehousesRoute /> },
];
