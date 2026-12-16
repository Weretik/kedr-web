import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const RolesPage = lazy(() => import('./pages/roles-page'));

/** «Система → Ролі та доступ»: the role's `system.roles` edit and delete show the buttons. */
function RolesRoute() {
  const { canEdit, canDelete } = useSectionAccess();
  return <RolesPage canDelete={canDelete} canEdit={canEdit} />;
}

export const rolesRoutes: RouteObject[] = [{ path: 'roles', element: <RolesRoute /> }];
