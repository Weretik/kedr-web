import { hasPermission, useAdminSession } from '@admin/core/auth';
import { useGetStaffAccountsQuery } from '@admin/users/data-access';
import { useMemo } from 'react';

import type { WorkAssignees } from '@admin/work/feature';
import type { WorkPerson } from '@admin/work/model';

/** People for «Звіт роботи» and «Для кого»: the staff list of «Користувачі» (the work report reads it too). */
export function useStaffMembers(skip = false): { staff: readonly WorkPerson[]; loading: boolean } {
  const { data, isLoading } = useGetStaffAccountsQuery(undefined, { skip });
  const staff = useMemo(
    () =>
      (data ?? []).map((account) => ({
        id: account.id,
        name: account.fullName || account.email,
        roleLabel: account.roleTitle,
      })),
    [data],
  );
  return { staff, loading: isLoading };
}

/** A role that may edit «Звіт роботи» gives a new task to anyone on «Мої задачі»; others only to themselves. */
export function useWorkAssignees(): WorkAssignees | null {
  const session = useAdminSession();
  const assigns =
    session.status === 'authenticated' && hasPermission(session.user, 'system.work-report:edit');
  const { staff } = useStaffMembers(!assigns);
  if (session.status !== 'authenticated' || !assigns) return null;
  const selfId = session.user.id;
  return staff.some((person) => person.id === selfId) ? { people: staff, selfId } : null;
}
