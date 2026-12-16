import { CreateRolePanel, DeleteRoleDialog, RoleEditPanel, RoleViewPanel } from '@admin/roles/ui';

import type { useRolePanel } from '../hooks/use-role-panel';
import type { PermissionCatalog, StaffRole } from '@admin/roles/model';

interface RolePanelsProps {
  panel: ReturnType<typeof useRolePanel>;
  catalog: PermissionCatalog;
  roles: readonly StaffRole[];
  canEdit: boolean;
  canDelete: boolean;
}

/** The open panel of «Ролі та доступ»: view, edit, create, or the delete dialog over the edit panel. */
export function RolePanels({ canDelete, canEdit, catalog, panel, roles }: RolePanelsProps) {
  const current = panel.panel;
  if (!current) return null;
  if (current.mode === 'create')
    return (
      <CreateRolePanel
        error={panel.error}
        onClose={panel.close}
        onCreate={(input) => void panel.create(input)}
        roles={roles}
        saving={panel.busy}
      />
    );
  const { role } = current;
  if (current.mode === 'view')
    return (
      <RoleViewPanel
        canEdit={canEdit}
        catalog={catalog}
        onClose={panel.close}
        onEdit={() => panel.edit(role)}
        role={role}
      />
    );
  return (
    <>
      <RoleEditPanel
        catalog={catalog}
        error={current.mode === 'edit' ? panel.error : undefined}
        key={`${role.id}-${role.version}`}
        onClose={panel.close}
        onDelete={canDelete ? () => panel.askDelete(role) : undefined}
        onSave={(draft) => void panel.save(role, draft)}
        role={role}
        saving={panel.busy}
      />
      {current.mode === 'delete' && (
        <DeleteRoleDialog
          deleting={panel.busy}
          error={panel.error}
          onCancel={() => panel.edit(role)}
          onConfirm={(replacementRoleId) => void panel.remove(role, replacementRoleId)}
          role={role}
          roles={roles}
        />
      )}
    </>
  );
}
