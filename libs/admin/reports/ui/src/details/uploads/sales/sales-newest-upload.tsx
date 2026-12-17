import { formatUploadedAt, isUploadPending, salesUploadText } from '@admin/reports/model';
import { Alert, AlertTitle, Button, CircularProgress, Stack, Typography } from '@mui/material';

import type { SalesUpload } from '@admin/reports/model';

interface SalesNewestUploadProps {
  upload: SalesUpload | null;
  nameLinksHref: string;
}

/** The newest sales file: waiting, refused with a reason, or what it stored (spec admin/reports/003 R-36). */
export function SalesNewestUpload({ nameLinksHref, upload }: SalesNewestUploadProps) {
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
  const { remarks, title } = salesUploadText(upload.result);
  const unlinked = upload.result.unlinkedProducts + upload.result.unlinkedBuyers > 0;
  return (
    <Alert
      action={
        unlinked ? (
          <Button color="inherit" href={nameLinksHref} size="small" variant="outlined">
            Звʼязати назви →
          </Button>
        ) : undefined
      }
      severity={remarks.length ? 'warning' : 'success'}
    >
      <AlertTitle>
        {formatUploadedAt(upload.finishedAt ?? upload.receivedAt)} — {title}
      </AlertTitle>
      {remarks.join(' ')}
    </Alert>
  );
}
