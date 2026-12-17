import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { useState } from 'react';

import type { ChangeEvent, DragEvent } from 'react';

const excelTypes = '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

interface SalesUploadCardProps {
  file: File | null;
  onChooseFile: (file: File | null) => void;
  onUpload: () => void;
  uploading: boolean;
  /** Another report of «Завантаження даних»: its hint and file label (spec 003 R-36). */
  hint?: string;
  fileLabel?: string;
}

const salesHint =
  'Google-таблиця «Sale Kedr» → Файл → Завантажити → .xlsx. Вкладка = місяць. Місяць, який уже є, замінюється.';

/**
 * The .xlsx of «Завантаження даних» in a compact vertical drop zone: drag a file or choose it, then
 * send it (spec reports/001 R-1, admin/reports/003 R-36).
 */
export function SalesUploadCard({
  file,
  fileLabel = 'Файл звіту продажів',
  hint = salesHint,
  onChooseFile,
  onUpload,
  uploading,
}: SalesUploadCardProps) {
  const [over, setOver] = useState(false);
  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    onChooseFile(event.target.files?.[0] ?? null);
    event.target.value = '';
  };
  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setOver(false);
    if (!uploading) onChooseFile(event.dataTransfer.files[0] ?? null);
  };

  return (
    <Box
      onDragLeave={() => setOver(false)}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDrop={drop}
      sx={(theme) => ({
        bgcolor: over
          ? `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 8%, transparent)`
          : 'action.hover',
        border: 2,
        borderColor: over ? 'primary.main' : 'divider',
        borderRadius: 2,
        borderStyle: 'dashed',
        p: 2,
        transition: theme.transitions.create(['border-color', 'background-color']),
      })}
    >
      <Stack spacing={1.25} sx={{ alignItems: 'flex-start' }}>
        <Box
          aria-hidden
          sx={(theme) => ({
            bgcolor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 12%, transparent)`,
            borderRadius: 2,
            color: 'primary.main',
            fontSize: 22,
            fontWeight: 800,
            lineHeight: '40px',
            textAlign: 'center',
            width: 40,
          })}
        >
          ↑
        </Box>
        <Typography sx={{ fontWeight: 800 }} variant="body1">
          Перетягніть .xlsx
          <br />
          або{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            оберіть файл
          </Box>
        </Typography>
        <Typography color="text.secondary" variant="caption">
          {hint}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Button component="label" disabled={uploading} size="small" variant="contained">
            Обрати файл
            <input
              accept={excelTypes}
              aria-label={fileLabel}
              hidden
              onChange={choose}
              type="file"
            />
          </Button>
          {file ? (
            <Button
              disabled={uploading}
              onClick={onUpload}
              size="small"
              startIcon={uploading ? <CircularProgress color="inherit" size={16} /> : undefined}
              variant="outlined"
            >
              Завантажити
            </Button>
          ) : null}
        </Stack>
        {file ? (
          <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
            {file.name}
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
}
