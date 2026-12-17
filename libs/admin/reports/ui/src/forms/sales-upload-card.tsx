import { SectionCard } from '@admin/shared/ui';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import { Button, CircularProgress, Stack, Typography } from '@mui/material';

import type { ChangeEvent } from 'react';

const excelTypes = '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

interface SalesUploadCardProps {
  file: File | null;
  onChooseFile: (file: File | null) => void;
  onUpload: () => void;
  uploading: boolean;
  /** Another report of «Завантаження даних»: its title, hint and file label (spec 003 R-36). */
  title?: string;
  hint?: string;
  fileLabel?: string;
}

const salesHint =
  'Звіт 1С «Покупатель - Товар» або вся Google-таблиця «Sale Kedr» (Файл → Завантажити → .xlsx): кожна вкладка — окремий місяць з рядка «За период с … по …». Місяць, який уже є, заміниться. Файл обробляється у фоні кілька хвилин, сторінку можна закрити.';

/** The 1C report «Покупатель - Товар» as .xlsx, a tab per month (spec reports/001 R-1). */
export function SalesUploadCard({
  file,
  fileLabel = 'Файл звіту продажів',
  hint = salesHint,
  onChooseFile,
  onUpload,
  title = 'Завантажити продажі',
  uploading,
}: SalesUploadCardProps) {
  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    onChooseFile(event.target.files?.[0] ?? null);
    event.target.value = '';
  };

  return (
    <SectionCard title={title}>
      <Stack spacing={2}>
        <Typography color="text.secondary" variant="body2">
          {hint}
        </Typography>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ alignItems: { sm: 'center' } }}
        >
          <Button
            component="label"
            disabled={uploading}
            startIcon={<UploadFileOutlinedIcon />}
            variant="outlined"
          >
            Вибрати файл .xlsx
            <input
              accept={excelTypes}
              aria-label={fileLabel}
              hidden
              onChange={choose}
              type="file"
            />
          </Button>
          <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
            {file ? file.name : 'Файл не вибрано'}
          </Typography>
        </Stack>
        <Button
          disabled={!file || uploading}
          onClick={onUpload}
          startIcon={uploading ? <CircularProgress color="inherit" size={18} /> : undefined}
          sx={{ alignSelf: 'flex-start', minHeight: 44 }}
          variant="contained"
        >
          Завантажити
        </Button>
      </Stack>
    </SectionCard>
  );
}
