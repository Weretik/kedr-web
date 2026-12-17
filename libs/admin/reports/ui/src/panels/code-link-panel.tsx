import { AdminEditPanel } from '@admin/shared/ui';
import {
  Alert,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import type { CodeLinkRow } from '@admin/reports/model';

interface CodeLinkPanelProps {
  /** The sales name being linked; null closes the panel. */
  row: CodeLinkRow | null;
  onSave: (code: string) => void;
  onClose: () => void;
  saving: boolean;
  error: string | null;
}

/** «Інший…»: picks a movement code for a sales name, from the suggestions or typed (spec R-37). */
export function CodeLinkPanel({ error, onClose, onSave, row, saving }: CodeLinkPanelProps) {
  const [code, setCode] = useState('');
  const [shownFor, setShownFor] = useState<string | null>(null);
  if ((row?.name ?? null) !== shownFor) {
    setShownFor(row?.name ?? null);
    setCode('');
  }
  const value = code.trim();
  return (
    <AdminEditPanel
      actions={
        <>
          <Button disabled={saving} onClick={onClose}>
            Скасувати
          </Button>
          <Button disabled={!value || saving} type="submit" variant="contained">
            Зберегти
          </Button>
        </>
      }
      busy={saving}
      onClose={onClose}
      onSubmit={(event) => {
        event.preventDefault();
        if (value) onSave(value);
      }}
      open={row !== null}
      subtitle={row?.name}
      title="Інший товар"
    >
      <Typography color="text.secondary" variant="body2">
        Усі продажі цієї назви, і майбутні теж, рахуватимуться на вибраний код.
      </Typography>
      {row?.suggestions.length ? (
        <RadioGroup
          aria-label="Схожі товари з руху"
          onChange={(event) => setCode(event.target.value)}
          value={code}
        >
          {row.suggestions.map((item) => (
            <FormControlLabel
              control={<Radio />}
              key={item.code}
              label={`${item.name} · ${item.code} · ${Math.round(item.similarity * 100)} %`}
              value={item.code}
            />
          ))}
        </RadioGroup>
      ) : null}
      <TextField label="Код 1С" onChange={(event) => setCode(event.target.value)} value={code} />
      {error ? <Alert severity="error">{error}</Alert> : null}
    </AdminEditPanel>
  );
}
