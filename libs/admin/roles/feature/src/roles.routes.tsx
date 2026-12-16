import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const RolesPage = lazy(() => import('./pages/roles-page'));

export interface RolesRouteOptions {
  /** Hooks from the app: whether the signed-in role may change (`system.roles:edit`) and delete roles. */
  useCanEditRoles: () => boolean;
  useCanDeleteRoles: () => boolean;
}

/** «Система → Ролі та доступ»; the app opens the route only for `system.roles:view`. */
export function createRolesRoutes({
  useCanDeleteRoles,
  useCanEditRoles,
}: RolesRouteOptions): RouteObject[] {
  function RolesRoute() {
    return <RolesPage canDelete={useCanDeleteRoles()} canEdit={useCanEditRoles()} />;
  }
  return [{ path: 'roles', element: <RolesRoute /> }];
}
