import { canView, RequireRole } from '@admin/core/auth';

import type { RouteObject } from 'react-router-dom';

/**
 * Opens the routes of a section only to a role with its `view` permission (spec identity/003);
 * with several sections, any one of them is enough. Others see "no access" inside the layout.
 */
export const guardSection = (
  sections: string | readonly string[],
  children: RouteObject[],
): RouteObject => {
  const codes = typeof sections === 'string' ? [sections] : sections;
  return {
    element: <RequireRole allow={(user) => codes.some((section) => canView(user, section))} />,
    children,
  };
};
