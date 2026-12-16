import { hasRoleFormErrors, roleTitleLength, validateRoleForm } from '@admin/roles/model';
import { AdminEditPanel } from '@admin/shared/ui';
import { Alert, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';

import type { NewRoleInput, RoleFormErrors, StaffRole } from '@admin/roles/model';

interface CreateRolePanelProps {
  /** Roles whose rights the new one can start with. */
  roles: readonly StaffRole[];
  saving: boolean;
  error?: string;
  onCreate: (input: NewRoleInput) => void;
  onClose: () => void;
}

const empty = '';

/** «Нова роль»: title, description, and the rights to start from; the rights table opens next. */
export function CreateRolePanel({ error, onClose, onCreate, roles, saving }: CreateRolePanelProps) {
  const [input, setInput] = useState<NewRoleInput>({
    title: '',
    description: '',
    copyFromRoleId: null,
  });
  const [errors, setErrors] = useState<RoleFormErrors>({});
  const update = (change: Partial<NewRoleInput>) => {
    setInput({ ...input, ...change });
    setErrors({});
  };
  return (
    <AdminEditPanel
      actions={
        <>
          <Button disabled={saving} onClick={onClose}>
            Скасувати
          </Button>
          <Button disabled={saving} type="submit" variant="contained">
            {saving ? 'Створення…' : 'Створити'}
          </Button>
        </>
      }
      busy={saving}
      onClose={onClose}
      onSubmit={(event) => {
        event.preventDefault();
        const found = validateRoleForm(input);
        setErrors(found);
        if (!saving && !hasRoleFormErrors(found)) onCreate(input);
      }}
      open
      title="Нова роль"
    >
      <Stack spacing={2}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <TextField
          disabled={saving}
          error={Boolean(errors.title)}
          helperText={errors.title}
          label="Назва ролі"
          onChange={(event) => update({ title: event.target.value })}
          required
          slotProps={{ htmlInput: { maxLength: roleTitleLength.max } }}
          value={input.title}
        />
        <TextField
          disabled={saving}
          error={Boolean(errors.description)}
          helperText={errors.description}
          label="Опис (необовʼязково)"
          multiline
          onChange={(event) => update({ description: event.target.value })}
          value={input.description}
        />
        <TextField
          disabled={saving}
          label="Почати з прав ролі"
          onChange={(event) => update({ copyFromRoleId: event.target.value || null })}
          select
          value={input.copyFromRoleId ?? empty}
        >
          <MenuItem value={empty}>Без прав (порожня)</MenuItem>
          {roles
            .filter((role) => !role.isLocked)
            .map((role) => (
              <MenuItem key={role.id} value={role.id}>
                {role.title}
              </MenuItem>
            ))}
        </TextField>
        <Typography color="text.secondary" variant="body2">
          Після «Створити» відкриється таблиця прав: розділи по групах меню і окремі дії. Права
          можна змінити будь-коли.
        </Typography>
      </Stack>
    </AdminEditPanel>
  );
}
