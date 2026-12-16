import { AdminEditPanel, DetailField, DetailFieldList } from '@admin/shared/ui';
import { Alert, Button, Stack } from '@mui/material';

import { PermissionMatrix } from '../components/permission-matrix';
import { SpecialActions } from '../components/special-actions';

import type { PermissionCatalog, StaffRole } from '@admin/roles/model';

interface RoleViewPanelProps {
  role: StaffRole;
  catalog: PermissionCatalog;
  canEdit: boolean;
  onEdit: () => void;
  onClose: () => void;
}

/** One role read-only: texts, the rights by menu block, and «Редагувати». */
export function RoleViewPanel({ canEdit, catalog, onClose, onEdit, role }: RoleViewPanelProps) {
  return (
    <AdminEditPanel
      actions={
        <>
          <Button onClick={onClose}>Закрити</Button>
          {canEdit && !role.isLocked && (
            <Button onClick={onEdit} variant="contained">
              Редагувати
            </Button>
          )}
        </>
      }
      onClose={onClose}
      open
      subtitle={role.title}
      title="Роль"
    >
      <Stack spacing={2}>
        <DetailFieldList columns={2}>
          <DetailField label="Опис" value={role.description || '—'} />
          <DetailField label="Користувачів" value={String(role.userCount)} />
        </DetailFieldList>
        {role.isLocked ? (
          <Alert severity="info">
            «Адміністратор» має всі права, зокрема на нові розділи. Змінити або видалити цю роль не
            можна.
          </Alert>
        ) : (
          <>
            <PermissionMatrix catalog={catalog} permissions={role.permissions} />
            <SpecialActions catalog={catalog} permissions={role.permissions} />
          </>
        )}
      </Stack>
    </AdminEditPanel>
  );
}
