import { formatUploadedAt, isUploadPending, stockUploadText } from '@admin/reports/model';
import { Alert, AlertTitle, CircularProgress, Stack, Typography } from '@mui/material';

import type { StockUpload } from '@admin/reports/model';

/** The newest movement file: waiting, refused with a reason, or what it stored (spec R-36). */
export function StockUploadNote({ upload }: { upload: StockUpload | null }) {
  if (!upload) return null;
  if (isUploadPending(upload))
    return (
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <CircularProgress aria-label="Файл обробляється" size={16} />
        <Typography variant="body2">
          {upload.fileName} — обробляємо, сторінка оновиться сама.
        </Typography>
      </Stack>
    );
  if (upload.status === 'failed')
    return (
      <Alert severity="error">
        <AlertTitle>{upload.fileName} не завантажено</AlertTitle>
        {upload.error ?? 'Файл не вдалося прочитати.'}
      </Alert>
    );
  if (!upload.result) return null;
  const { remarks, title } = stockUploadText(upload.result);
  return (
    <Alert severity={remarks.length ? 'warning' : 'success'}>
      <AlertTitle>
        {formatUploadedAt(upload.finishedAt ?? upload.receivedAt)} — {title}
      </AlertTitle>
      {remarks.join(' ')}
    </Alert>
  );
}
