import { hasPermission, useAdminSession } from '@admin/core/auth';
import { useGetStaffAccountsQuery } from '@admin/users/data-access';
import { useMemo } from 'react';

/**
 * App slot of «Співробітники 1С»: the emails that «Користувачі» already has. Null for a role that may
 * not add a user, and until the list is loaded, so nobody is offered a second user.
 */
export function useUserEmails(): readonly string[] | null {
  const session = useAdminSession();
  const allowed =
    session.status === 'authenticated' && hasPermission(session.user, 'system.users:edit');
  const { data } = useGetStaffAccountsQuery(undefined, { skip: !allowed });
  return useMemo(
    () => (allowed && data ? data.map((account) => account.email) : null),
    [allowed, data],
  );
}
