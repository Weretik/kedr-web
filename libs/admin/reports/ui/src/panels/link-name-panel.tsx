import { AdminEditPanel } from '@admin/shared/ui';
import {
  Alert,
  Button,
  FormControlLabel,
  LinearProgress,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';

import type { LinkCandidate, NameLinkKind, NameLinkRow } from '@admin/reports/model';

interface LinkNamePanelProps {
  kind: NameLinkKind;
  /** The report name being linked; null closes the panel. */
  row: NameLinkRow | null;
  search: string;
  onSearchChange: (value: string) => void;
  candidates: readonly LinkCandidate[];
  loading: boolean;
  selected: string;
  onSelect: (code: string) => void;
  onSave: () => void;
  onClose: () => void;
  /** R-10, buyers only: 1C does not send this client to the site yet. */
  onMarkNotInAdmin: () => void;
  saving: boolean;
  error: string | null;
}

/** Picks the admin product or client for one report name; the link is remembered (spec reports/001 R-8). */
export function LinkNamePanel({
  candidates,
  error,
  kind,
  loading,
  onClose,
  onMarkNotInAdmin,
  onSave,
  onSearchChange,
  onSelect,
  row,
  saving,
  search,
  selected,
}: LinkNamePanelProps) {
  const what = kind === 'product' ? 'товар' : 'клієнта';

  return (
    <AdminEditPanel
      actions={
        <>
          <Button disabled={saving} onClick={onClose}>
            Скасувати
          </Button>
          {kind === 'buyer' ? (
            <Button disabled={saving} onClick={onMarkNotInAdmin}>
              Немає на сайті
            </Button>
          ) : null}
          <Button disabled={!selected || saving} type="submit" variant="contained">
            Зберегти
          </Button>
        </>
      }
      busy={saving}
      onClose={onClose}
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
      open={row !== null}
      subtitle={row?.name}
      title="Звʼязати назву"
    >
      <Typography color="text.secondary" variant="body2">
        Виберіть {what} в адмінці. Звʼязок запамʼятається і діятиме для наступних звітів.
        {kind === 'buyer'
          ? ' Якщо клієнта немає, бо 1С його не передає, натисніть «Немає на сайті»: коли 1С почне передавати, звʼязок зробиться сам.'
          : null}
      </Typography>
      <TextField
        label={kind === 'product' ? 'Пошук товару за назвою або кодом' : 'Пошук клієнта'}
        onChange={(event) => onSearchChange(event.target.value)}
        value={search}
      />
      {loading ? <LinearProgress aria-label="Пошук" /> : null}
      {!loading && candidates.length === 0 ? (
        <Typography color="text.secondary" variant="body2">
          Нічого не знайдено. Змініть пошук.
        </Typography>
      ) : null}
      <RadioGroup
        aria-label={`Вибір: ${what}`}
        onChange={(event) => onSelect(event.target.value)}
        value={selected}
      >
        {candidates.map((candidate) => (
          <FormControlLabel
            control={<Radio />}
            key={candidate.code}
            label={`${candidate.name} · ${candidate.code}`}
            value={candidate.code}
          />
        ))}
      </RadioGroup>
      {error ? <Alert severity="error">{error}</Alert> : null}
    </AdminEditPanel>
  );
}
