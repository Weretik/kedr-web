import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { SalesMonthsList, SalesUploadCard, UploadKeyCard } from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { UploadResult } from '../components/upload-result';
import { useSalesUpload } from '../hooks/uploads/use-sales-upload';
import { useUploadKey } from '../hooks/uploads/use-upload-key';

/** «Завантаження продажів»: upload the 1C report, see the stored months, manage the script's key (R-12). */
export function SalesUploadsPage() {
  const upload = useSalesUpload();
  const months = useGetSalesMonthsQuery();
  const key = useUploadKey();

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
      {upload.result ? <UploadResult result={upload.result} /> : null}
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
