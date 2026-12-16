import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { SalesMonthsList, SalesUploadCard } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { UploadResult } from '../components/upload-result';
import { useSalesUpload } from '../hooks/use-sales-upload';

/** «Завантаження продажів»: upload a month of the 1C report and see which months are stored. */
export function SalesUploadsPage() {
  const upload = useSalesUpload();
  const months = useGetSalesMonthsQuery();

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Завантаження продажів" />
      <SalesUploadCard
        file={upload.file}
        onChooseFile={upload.chooseFile}
        onUpload={() => void upload.send()}
        uploading={upload.uploading}
      />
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
    </Stack>
  );
}
