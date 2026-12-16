import { canEditCatalog, hasPermission, useAdminSession } from '@admin/core/auth';

import type { DashboardQuickActions } from '@admin/dashboard/feature';

/** Whether the signed-in user may change the catalog structure: the special action `extra.site-structure`. */
export function useCanEditCatalog(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canEditCatalog(session.user);
}

/** «Нове замовлення» and «Нова стаття» on «Огляд» open pages of other sections, so they take those edits. */
export function useDashboardQuickActions(): DashboardQuickActions {
  const session = useAdminSession();
  const can = (code: string) =>
    session.status === 'authenticated' && hasPermission(session.user, code);
  return { newOrder: can('sales.orders:edit'), newArticle: can('site.articles:edit') };
}

export function useSignedInUserName(): string | null {
  const session = useAdminSession();
  return session.status === 'authenticated' ? session.user.fullName : null;
}

export function useSignedInUserId(): string | null {
  const session = useAdminSession();
  return session.status === 'authenticated' ? session.user.id : null;
}
