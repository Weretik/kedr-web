import { Typography } from '@mui/material';

import { formatChanged } from './changed-note';

interface OneCSyncNoteProps {
  /** When 1C last refreshed the data; null when it never did. */
  syncedAt: string | null;
  /** «Оновлено з 1С» by default; an order says «Залишки з 1С», because its prices are not from this moment. */
  label?: string;
}

/** Quiet note «Оновлено з 1С: 28 груд. 2026 р., 13:00» beside the title of data copied from 1C. */
export function OneCSyncNote({ syncedAt, label = 'Оновлено з 1С' }: OneCSyncNoteProps) {
  return (
    <Typography color="text.secondary" sx={{ pt: 0.75, textAlign: 'right' }} variant="caption">
      {syncedAt ? `${label}: ${formatChanged(syncedAt)}` : 'З 1С ще не оновлювали'}
    </Typography>
  );
}
