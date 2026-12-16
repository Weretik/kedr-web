import { formatUploadedAt, uploadByKeyUrl } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Stack, TextField, Typography } from '@mui/material';

import type { UploadKeyState } from '@admin/reports/model';

interface UploadKeyCardProps {
  state: UploadKeyState | null;
  /** The whole key right after it was made; null afterwards. */
  createdKey: string | null;
  busy: boolean;
  error: string | null;
  onCreate: () => void;
  onRevoke: () => void;
}

const describe = (state: UploadKeyState) =>
  [
    `Ключ діє: ${state.prefix ?? ''}…`,
    state.createdAt ? `створено ${formatUploadedAt(state.createdAt)}` : null,
    state.lastUsedAt ? `востаннє ${formatUploadedAt(state.lastUsedAt)}` : 'ще не використовувався',
  ]
    .filter(Boolean)
    .join(' · ');

/** The key a PowerShell script uploads the sales file with; it can do nothing else (spec reports/001 R-12). */
export function UploadKeyCard({
  busy,
  createdKey,
  error,
  onCreate,
  onRevoke,
  state,
}: UploadKeyCardProps) {
  const active = state?.active ?? false;

  return (
    <SectionCard title="Завантаження зі скрипту (PowerShell)">
      <Stack spacing={2}>
        <Typography color="text.secondary" variant="body2">
          Ключ дозволяє лише завантажити файл продажів на адресу {uploadByKeyUrl}. Новий ключ
          вимикає попередній.
        </Typography>
        {createdKey ? (
          <Alert severity="warning">
            <Stack spacing={1}>
              <Typography variant="body2">
                Скопіюйте ключ зараз: більше його не буде видно. Зберігайте лише на своєму
                компʼютері.
              </Typography>
              <TextField
                label="Ключ"
                size="small"
                slotProps={{ htmlInput: { readOnly: true, style: { fontFamily: 'monospace' } } }}
                value={createdKey}
              />
            </Stack>
          </Alert>
        ) : null}
        <Typography variant="body2">
          {state ? (active ? describe(state) : 'Ключа немає: скрипт не може завантажувати.') : '…'}
        </Typography>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <Stack direction="row" spacing={1}>
          <Button disabled={busy || !state} onClick={onCreate} variant="outlined">
            {active ? 'Новий ключ' : 'Створити ключ'}
          </Button>
          {active ? (
            <Button color="error" disabled={busy} onClick={onRevoke}>
              Відкликати
            </Button>
          ) : null}
        </Stack>
      </Stack>
    </SectionCard>
  );
}
