import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { Appear, SalesMonthsList, SalesUploadCard, SalesUploadsList } from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { UploadResult } from '../../components/sales-data/upload-result';
import { useSalesUpload } from '../../hooks/uploads/use-sales-upload';
import { useSalesUploads } from '../../hooks/uploads/use-sales-uploads';

/**
 * «Завантаження продажів»: send the 1C report, watch the background task read it (R-13), see the
 * stored months.
 */
export function SalesUploadsPage() {
  const upload = useSalesUpload();
  const uploads = useSalesUploads();
  const months = useGetSalesMonthsQuery();
  const newest = uploads.newest;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Завантаження продажів" />
      <CanEdit>
        <Appear>
          <SalesUploadCard
            file={upload.file}
            onChooseFile={upload.chooseFile}
            onUpload={() => void upload.send()}
            uploading={upload.uploading}
          />
        </Appear>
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
      <Appear order={1}>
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
      </Appear>
      <Appear order={2}>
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
      </Appear>
    </Stack>
  );
}
