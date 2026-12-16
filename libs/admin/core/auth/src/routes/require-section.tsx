import { SectionAccessProvider } from '@admin/shared/access';
import { Outlet } from 'react-router-dom';

import { NoAccessPage } from '../pages/no-access-page';
import { sectionAccess } from '../session/permission-rules';
import { canView } from '../session/session-user';
import { useAdminSession } from '../session/use-admin-session';

interface RequireSectionProps {
  /** The page's sections; the first one gives edit and delete, any one opens the page. */
  sections: readonly string[];
}

/**
 * Layout route of a menu section (spec identity/003): "no access" without its `view`, otherwise
 * the page with the role's edit and delete set for its buttons.
 */
export function RequireSection({ sections }: RequireSectionProps) {
  const session = useAdminSession();

  if (session.status !== 'authenticated') return <NoAccessPage />;
  const { user } = session;
  if (!sections.some((section) => canView(user, section))) return <NoAccessPage />;

  return (
    <SectionAccessProvider value={sectionAccess(user, sections)}>
      <Outlet />
    </SectionAccessProvider>
  );
}
