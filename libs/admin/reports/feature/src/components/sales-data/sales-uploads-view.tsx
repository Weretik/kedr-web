import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import {
  latestSalesUpload,
  salesUploadChecks,
  salesUploadFigures,
  uploadedMonths,
} from '@admin/reports/model';
import {
  DataUploadsLayout,
  SalesMonthsTable,
  SalesTurnoverChart,
  SalesUploadCard,
} from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { Alert, Button, Skeleton } from '@mui/material';

import { useSalesUpload } from '../../hooks/uploads/use-sales-upload';
import { useSalesUploads } from '../../hooks/uploads/use-sales-uploads';
import { uploadLinks } from '../../reports.paths';

import type { ReactNode } from 'react';

/**
 * «Продажі» of «Завантаження даних» in the layout shared with «Рух товарів» (spec
 * admin/reports/003 R-36, concept 15, 17): file and newest upload, four cards, turnover by month,
 * «Що перевірити» and what each month stored.
 */
export function SalesUploadsView({ switcher }: { switcher: ReactNode }) {
  const upload = useSalesUpload();
  const uploads = useSalesUploads();
  const months = useGetSalesMonthsQuery();
  const stored = months.data ?? [];

  return (
    <DataUploadsLayout
      chart={<SalesTurnoverChart months={stored} />}
      chartTitle="Оборот по місяцях, $"
      checks={salesUploadChecks(stored)}
      figures={salesUploadFigures(stored)}
      hrefs={uploadLinks}
      latest={latestSalesUpload(uploads.newest)}
      monthsState={
        months.isError ? (
          <Alert
            action={<Button onClick={() => months.refetch()}>Повторити</Button>}
            severity="error"
          >
            Не вдалося завантажити список місяців.
          </Alert>
        ) : months.isLoading ? (
          <Skeleton height={280} variant="rounded" />
        ) : null
      }
      notices={
        <>
          {upload.error ? <Alert severity="error">{upload.error}</Alert> : null}
          {uploads.isError ? (
            <Alert
              action={<Button onClick={() => uploads.refetch()}>Повторити</Button>}
              severity="error"
            >
              Не вдалося прочитати стан завантажень.
            </Alert>
          ) : null}
        </>
      }
      plate={uploadedMonths(stored.map((item) => item.month))?.plate ?? null}
      switcher={switcher}
      table={<SalesMonthsTable matchingHref={uploadLinks.matching} months={stored} />}
      upload={
        <CanEdit>
          <SalesUploadCard
            file={upload.file}
            onChooseFile={upload.chooseFile}
            onUpload={() => void upload.send()}
            uploading={upload.uploading}
          />
        </CanEdit>
      }
      uploadTitle="Завантажити продажі"
    />
  );
}
