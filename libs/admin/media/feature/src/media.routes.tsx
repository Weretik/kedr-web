import { useSectionAccess } from '@admin/shared/access';
import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const MediaPage = lazy(() => import('./pages/media-page'));

/** Files leave the CDN for good, so only a role with `catalog.media:delete` sees «Видалити». */
function MediaRoute() {
  const { canDelete } = useSectionAccess();
  return <MediaPage canDelete={canDelete} />;
}

export const mediaRoutes: RouteObject[] = [{ path: 'media', element: <MediaRoute /> }];
