import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  MenuItem,
  TextField,
} from '@mui/material';
import { useState } from 'react';

import type { StaffRole } from '@admin/roles/model';

interface DeleteRoleDialogProps {
  role: StaffRole;
  /** Every role; the deleted and the locked one are not offered as a replacement. */
  roles: readonly StaffRole[];
  deleting: boolean;
  error?: string;
  onConfirm: (replacementRoleId: string | null) => void;
  onCancel: () => void;
}

/** Deletes a role; its users first get the replacement role the admin picks. */
export function DeleteRoleDialog(props: DeleteRoleDialogProps) {
  const { deleting, error, onCancel, onConfirm, role, roles } = props;
  const replacements = roles.filter((other) => other.id !== role.id && !other.isLocked);
  const [replacementId, setReplacementId] = useState(replacements[0]?.id ?? '');
  const needsReplacement = role.userCount > 0;
  return (
    <Dialog aria-labelledby="delete-role-title" onClose={deleting ? undefined : onCancel} open>
      <DialogTitle id="delete-role-title">Видалити роль «{role.title}»?</DialogTitle>
      <DialogContent sx={{ display: 'grid', gap: 2 }}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <DialogContentText>
          {needsReplacement
            ? `Цю роль мають користувачів: ${role.userCount}. Оберіть роль, яку вони отримають замість неї.`
            : 'Цю роль ніхто не має. Видалення не можна скасувати.'}
        </DialogContentText>
        {needsReplacement && (
          <TextField
            disabled={deleting}
            label="Нова роль для цих користувачів"
            onChange={(event) => setReplacementId(event.target.value)}
            select
            value={replacementId}
          >
            {replacements.map((other) => (
              <MenuItem key={other.id} value={other.id}>
                {other.title}
              </MenuItem>
            ))}
          </TextField>
        )}
      </DialogContent>
      <DialogActions>
        <Button disabled={deleting} onClick={onCancel}>
          Скасувати
        </Button>
        <Button
          color="error"
          disabled={deleting || (needsReplacement && !replacementId)}
          onClick={() => onConfirm(needsReplacement ? replacementId : null)}
          variant="contained"
        >
          {deleting ? 'Видалення…' : 'Видалити роль'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
