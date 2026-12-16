import { RequireSection } from '@admin/core/auth';

import type { RouteObject } from 'react-router-dom';

/**
 * Opens the routes of a section only to a role with its `view` permission (spec identity/003); with
 * several sections any one is enough, and the first one gives the edit and delete buttons inside.
 */
export const guardSection = (
  sections: string | readonly string[],
  children: RouteObject[],
): RouteObject => ({
  element: <RequireSection sections={typeof sections === 'string' ? [sections] : sections} />,
  children,
});
