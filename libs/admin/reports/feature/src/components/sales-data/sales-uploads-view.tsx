import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import {
  Appear,
  SalesMonthsTable,
  SalesTurnoverChart,
  SalesUploadCard,
  SalesUploadNote,
} from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack } from '@mui/material';

import { useSalesUpload } from '../../hooks/uploads/use-sales-upload';
import { useSalesUploads } from '../../hooks/uploads/use-sales-uploads';
import { reportsPaths } from '../../reports.paths';

/**
 * «Продажі» of «Завантаження даних», built as «Рух товарів» (spec admin/reports/003 R-36,
 * concept 12): the upload card, the newest file, turnover by month and what each month stored.
 */
export function SalesUploadsView() {
  const upload = useSalesUpload();
  const uploads = useSalesUploads();
  const months = useGetSalesMonthsQuery();
  const stored = months.data ?? [];

  return (
    <Stack spacing={3}>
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
      {uploads.isError ? (
        <Alert
          action={<Button onClick={() => uploads.refetch()}>Повторити</Button>}
          severity="error"
        >
          Не вдалося прочитати стан завантажень.
        </Alert>
      ) : null}
      <SalesUploadNote
        matchingHref={reportsPaths.matching}
        months={stored}
        nameLinksHref={reportsPaths.nameLinks}
        upload={uploads.newest}
      />
      {months.isError ? (
        <Alert
          action={<Button onClick={() => months.refetch()}>Повторити</Button>}
          severity="error"
        >
          Не вдалося завантажити список місяців.
        </Alert>
      ) : months.isLoading ? (
        <Skeleton height={280} variant="rounded" />
      ) : (
        <>
          {stored.length > 0 ? (
            <Appear order={1}>
              <SectionCard title="Оборот по місяцях, $">
                <SalesTurnoverChart months={stored} />
              </SectionCard>
            </Appear>
          ) : null}
          <Appear order={2}>
            <SectionCard title="Що завантажилось по місяцях">
              <SalesMonthsTable matchingHref={reportsPaths.matching} months={stored} />
            </SectionCard>
          </Appear>
        </>
      )}
    </Stack>
  );
}
