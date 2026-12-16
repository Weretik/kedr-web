import {
  useCreateStaffRoleMutation,
  useDeleteStaffRoleMutation,
  useUpdateStaffRoleMutation,
} from '@admin/roles/data-access';
import { useState } from 'react';

import { roleErrorMessage } from '../errors/role-error-message';

import type { NewRoleInput, RoleDraft, StaffRole } from '@admin/roles/model';

export type RolePanel = { mode: 'view' | 'edit' | 'delete'; role: StaffRole } | { mode: 'create' };

/** The right panel of «Ролі та доступ» and its create, save and delete, each behind a pending lock. */
export function useRolePanel() {
  const [create, creating] = useCreateStaffRoleMutation();
  const [update, saving] = useUpdateStaffRoleMutation();
  const [remove, deleting] = useDeleteStaffRoleMutation();
  const [panel, setPanel] = useState<RolePanel | null>(null);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string | null>(null);
  const busy = creating.isLoading || saving.isLoading || deleting.isLoading;

  const open = (next: RolePanel | null) => {
    if (busy) return;
    setError(undefined);
    setPanel(next);
  };
  const run = async (action: () => Promise<string>, after: (message: string) => void) => {
    if (busy) return;
    setError(undefined);
    try {
      after(await action());
    } catch (cause) {
      setError(roleErrorMessage(cause));
    }
  };

  return {
    panel,
    error,
    notice,
    busy,
    clearNotice: () => setNotice(null),
    close: () => open(null),
    openCreate: () => open({ mode: 'create' }),
    view: (role: StaffRole) => open({ mode: 'view', role }),
    edit: (role: StaffRole) => open({ mode: 'edit', role }),
    askDelete: (role: StaffRole) => open({ mode: 'delete', role }),
    /** A new role opens in the edit panel with its rights table. */
    create: (input: NewRoleInput) =>
      run(async () => {
        const role = await create(input).unwrap();
        setPanel({ mode: 'edit', role });
        return `Роль «${role.title}» створено. Позначте її права.`;
      }, setNotice),
    save: (role: StaffRole, draft: RoleDraft) =>
      run(async () => {
        const saved = await update({ role, draft }).unwrap();
        setPanel(null);
        return `Роль «${saved.title}» збережено. Користувачі побачать зміни протягом хвилини.`;
      }, setNotice),
    remove: (role: StaffRole, replacementRoleId: string | null) =>
      run(async () => {
        await remove({ roleId: role.id, replacementRoleId }).unwrap();
        setPanel(null);
        return `Роль «${role.title}» видалено.`;
      }, setNotice),
  };
}
