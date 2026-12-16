import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import {
  SalesMonthsList,
  SalesUploadCard,
  SalesUploadsList,
  UploadKeyCard,
} from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { UploadResult } from '../components/upload-result';
import { useSalesUpload } from '../hooks/uploads/use-sales-upload';
import { useSalesUploads } from '../hooks/uploads/use-sales-uploads';
import { useUploadKey } from '../hooks/uploads/use-upload-key';

/**
 * «Завантаження продажів»: send the 1C report, watch the background task read it (R-13), see the
 * stored months, manage the script's key (R-12).
 */
export function SalesUploadsPage() {
  const upload = useSalesUpload();
  const uploads = useSalesUploads();
  const months = useGetSalesMonthsQuery();
  const key = useUploadKey();
  const newest = uploads.newest;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Завантаження продажів" />
      <CanEdit>
        <SalesUploadCard
          file={upload.file}
          onChooseFile={upload.chooseFile}
          onUpload={() => void upload.send()}
          uploading={upload.uploading}
        />
      </CanEdit>
      {upload.error ? <Alert severity="error">{upload.error}</Alert> : null}
      {upload.accepted && uploads.pending ? (
        <Alert severity="info">Файл прийнято. Він обробляється у фоні, стан оновиться сам.</Alert>
      ) : null}
      {newest?.status === 'failed' ? (
        <Alert severity="error">
          Файл «{newest.fileName}» не збережено: {newest.error}
        </Alert>
      ) : null}
      {newest?.status === 'done' && newest.result ? <UploadResult result={newest.result} /> : null}
      <SectionCard title="Останні завантаження">
        {uploads.isError ? (
          <Alert
            action={<Button onClick={() => uploads.refetch()}>Повторити</Button>}
            severity="error"
          >
            Не вдалося прочитати стан завантажень.
          </Alert>
        ) : uploads.uploads ? (
          <SalesUploadsList uploads={uploads.uploads} />
        ) : (
          <Skeleton height={80} variant="rounded" />
        )}
      </SectionCard>
      <SectionCard title="Завантажені місяці">
        {months.isError ? (
          <Alert
            action={<Button onClick={() => months.refetch()}>Повторити</Button>}
            severity="error"
          >
            Не вдалося завантажити список місяців.
          </Alert>
        ) : months.data ? (
          <SalesMonthsList months={months.data} />
        ) : (
          <Skeleton height={160} variant="rounded" />
        )}
      </SectionCard>
      <CanEdit>
        <UploadKeyCard
          busy={key.busy}
          createdKey={key.createdKey}
          error={key.loadError ? 'Не вдалося прочитати стан ключа.' : key.error}
          onCreate={key.create}
          onRevoke={key.revoke}
          state={key.state}
        />
      </CanEdit>
    </Stack>
  );
}
