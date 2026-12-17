import {
  latestStockUpload,
  stockUploadChecks,
  stockUploadFigures,
  uploadedMonths,
} from '@admin/reports/model';
import {
  DataUploadsLayout,
  SalesUploadCard,
  StockMonthsTable,
  StockMovesChart,
} from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { Alert, Button, Skeleton } from '@mui/material';

import { useStockUploads } from '../../hooks/stock-data/use-stock-uploads';
import { uploadLinks } from '../../reports.paths';

import type { ReactNode } from 'react';

const movementHint =
  'Google-таблиця «Рух товарів» → Файл → Завантажити → .xlsx. Вкладка = місяць. Місяць, який уже є, замінюється.';

/**
 * «Рух товарів» of «Завантаження даних» in the layout shared with «Продажі» (spec
 * admin/reports/003 R-36, concept 16): incoming and outgoing by month, negative rows, new codes.
 */
export function StockUploadsView({ switcher }: { switcher: ReactNode }) {
  const view = useStockUploads();
  const months = view.months;
  return (
    <DataUploadsLayout
      chart={<StockMovesChart label="Прихід і розхід по місяцях" months={months} />}
      chartCaption="Сума по всіх товарах."
      chartTitle="Прихід і розхід по місяцях, шт"
      checks={stockUploadChecks(months)}
      figures={stockUploadFigures(months)}
      hrefs={uploadLinks}
      latest={latestStockUpload(view.newest)}
      monthsState={
        view.monthsError ? (
          <Alert action={<Button onClick={view.refetchMonths}>Повторити</Button>} severity="error">
            Не вдалося завантажити список місяців.
          </Alert>
        ) : view.monthsLoading ? (
          <Skeleton height={280} variant="rounded" />
        ) : null
      }
      notices={view.error ? <Alert severity="error">{view.error}</Alert> : null}
      plate={uploadedMonths(months.map((item) => item.month))?.plate ?? null}
      switcher={switcher}
      table={<StockMonthsTable months={months} />}
      upload={
        <CanEdit>
          <SalesUploadCard
            file={view.file}
            fileLabel="Файл руху товарів"
            hint={movementHint}
            onChooseFile={view.chooseFile}
            onUpload={() => void view.send()}
            uploading={view.uploading}
          />
        </CanEdit>
      }
      uploadTitle="Завантажити рух товарів"
    />
  );
}
