import { roleDescriptionMaxLength, roleTitleLength } from '@admin/roles/model';
import { AdminEditPanel } from '@admin/shared/ui';
import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';

import { PermissionMatrix } from '../components/permission-matrix';
import { SpecialActions } from '../components/special-actions';
import { useRoleForm } from '../hooks/use-role-form';

import type { PermissionCatalog, RoleDraft, StaffRole } from '@admin/roles/model';

interface RoleEditPanelProps {
  role: StaffRole;
  catalog: PermissionCatalog;
  saving: boolean;
  error?: string;
  /** Missing when the signed-in role may not delete roles. */
  onDelete?: () => void;
  onSave: (draft: RoleDraft) => void;
  onClose: () => void;
}

/** Title, description, and the rights of one role, saved together. */
export function RoleEditPanel(props: RoleEditPanelProps) {
  const { catalog, error, onClose, onDelete, onSave, role, saving } = props;
  const form = useRoleForm(role, onSave);
  return (
    <AdminEditPanel
      actions={
        <>
          {onDelete && (
            <Button color="error" disabled={saving} onClick={onDelete}>
              Видалити роль
            </Button>
          )}
          <Box sx={{ flex: 1 }} />
          <Button disabled={saving} onClick={onClose}>
            Скасувати
          </Button>
          <Button disabled={saving} type="submit" variant="contained">
            {saving ? 'Збереження…' : 'Зберегти'}
          </Button>
        </>
      }
      busy={saving}
      onClose={onClose}
      onSubmit={(event) => {
        event.preventDefault();
        if (!saving) form.submit();
      }}
      open
      subtitle={role.title}
      title="Редагування ролі"
    >
      <Stack spacing={2}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <TextField
          disabled={saving}
          error={Boolean(form.errors.title)}
          helperText={form.errors.title}
          label="Назва ролі"
          onChange={(event) => form.update({ title: event.target.value })}
          required
          slotProps={{ htmlInput: { maxLength: roleTitleLength.max } }}
          value={form.draft.title}
        />
        <TextField
          disabled={saving}
          error={Boolean(form.errors.description)}
          helperText={form.errors.description}
          label="Опис"
          multiline
          onChange={(event) => form.update({ description: event.target.value })}
          slotProps={{ htmlInput: { maxLength: roleDescriptionMaxLength } }}
          value={form.draft.description}
        />
        <Typography color="text.secondary" variant="body2">
          Редагування вмикає й перегляд, видалення вмикає й редагування. Галочка біля групи ставить
          право на всі її розділи.
        </Typography>
        <PermissionMatrix
          catalog={catalog}
          onChange={(permissions) => form.update({ permissions })}
          permissions={form.draft.permissions}
        />
        <SpecialActions
          catalog={catalog}
          onChange={(permissions) => form.update({ permissions })}
          permissions={form.draft.permissions}
        />
      </Stack>
    </AdminEditPanel>
  );
}
