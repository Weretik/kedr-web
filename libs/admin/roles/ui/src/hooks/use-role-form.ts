import { hasRoleFormErrors, validateRoleForm } from '@admin/roles/model';
import { useState } from 'react';

import type { RoleDraft, RoleFormErrors, StaffRole } from '@admin/roles/model';

/** The edit panel's form: title, description and the permission set, checked before the save. */
export function useRoleForm(role: StaffRole, onSave: (draft: RoleDraft) => void) {
  const [draft, setDraft] = useState<RoleDraft>({
    title: role.title,
    description: role.description,
    permissions: role.permissions,
  });
  const [errors, setErrors] = useState<RoleFormErrors>({});

  const update = (change: Partial<RoleDraft>) => {
    setDraft((current) => ({ ...current, ...change }));
    if (change.title !== undefined || change.description !== undefined) setErrors({});
  };

  const submit = () => {
    const found = validateRoleForm(draft);
    setErrors(found);
    if (!hasRoleFormErrors(found)) onSave(draft);
  };

  return { draft, errors, update, submit };
}
