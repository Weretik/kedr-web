import { Box, Button, Collapse, Stack, Typography } from '@mui/material';
import { useId, useState } from 'react';

import { UploadDetailsList } from './upload-details-list';
import { ToneChip } from '../../../components/cards/tone-chip';

import type {
  LatestUpload,
  LatestUploadStatus,
  StockTone,
  UploadHrefs,
} from '@admin/reports/model';

const statusChip: Record<LatestUploadStatus, { label: string; tone: StockTone }> = {
  done: { label: '✓ Оброблено', tone: 'good' },
  remarks: { label: 'Є зауваження', tone: 'warn' },
  failed: { label: 'Не завантажено', tone: 'bad' },
  pending: { label: 'Обробляється', tone: 'info' },
};

interface LatestUploadLineProps {
  latest: LatestUpload | null;
  hrefs: UploadHrefs;
}

/**
 * «Останнє завантаження»: status, file name and one line; «Деталі ▾» opens what the file stored
 * (owner 2026-12-17: only on click, spec admin/reports/003 R-36).
 */
export function LatestUploadLine({ hrefs, latest }: LatestUploadLineProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const canOpen = Boolean(latest && (latest.details.length || latest.remarks.length));
  return (
    <Stack spacing={0.75}>
      <Typography
        color="text.secondary"
        component="h3"
        sx={{ fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}
        variant="caption"
      >
        Останнє завантаження
      </Typography>
      {latest ? (
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 1.5 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <ToneChip
              blink={latest.status === 'failed'}
              label={statusChip[latest.status].label}
              tone={statusChip[latest.status].tone}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700, overflowWrap: 'anywhere' }} variant="body2">
                {latest.fileName}
              </Typography>
              <Typography color="text.secondary" variant="caption">
                {latest.line}
              </Typography>
            </Box>
            {canOpen ? (
              <Button
                aria-controls={detailsId}
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                size="small"
                sx={{ flexShrink: 0 }}
                variant="outlined"
              >
                {open ? 'Сховати ▴' : 'Деталі ▾'}
              </Button>
            ) : null}
          </Stack>
          {canOpen ? (
            <Collapse id={detailsId} in={open} unmountOnExit>
              <UploadDetailsList hrefs={hrefs} latest={latest} />
            </Collapse>
          ) : null}
        </Box>
      ) : (
        <Typography color="text.secondary" variant="body2">
          Ще нічого не завантажено.
        </Typography>
      )}
    </Stack>
  );
}
