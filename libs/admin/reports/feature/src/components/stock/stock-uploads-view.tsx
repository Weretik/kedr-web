import { shortMonthYear } from '@admin/reports/model';
import {
  Appear,
  SalesUploadCard,
  StockMonthsTable,
  StockMovesChart,
  StockUploadNote,
} from '@admin/reports/ui';
import { CanEdit } from '@admin/shared/access';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack, Typography } from '@mui/material';

import { useStockUploads } from '../../hooks/stock-data/use-stock-uploads';

const movementHint =
  'Файл з Google-таблиці «Рух товарів». Кожна вкладка — місяць, назва як у 1С: «01.11.26 - 30.11.26». Колонки: Товар · Код · Початковий залишок · Прихід · Розхід · Кінцевий залишок. Місяць, який вже є, замінюється.';

/** «Рух товарів» of «Завантаження даних» (spec admin/reports/003 R-36, concept 11). */
export function StockUploadsView() {
  const view = useStockUploads();
  const months = view.months;
  const range =
    months.length > 0
      ? `${shortMonthYear(months[0]?.month ?? '')} – ${shortMonthYear(months[months.length - 1]?.month ?? '')}`
      : '';
  return (
    <Stack spacing={3}>
      <CanEdit>
        <Appear>
          <SalesUploadCard
            file={view.file}
            fileLabel="Файл руху товарів"
            hint={movementHint}
            onChooseFile={view.chooseFile}
            onUpload={() => void view.send()}
            title="Завантажити рух товарів"
            uploading={view.uploading}
          />
        </Appear>
      </CanEdit>
      {view.error ? <Alert severity="error">{view.error}</Alert> : null}
      <StockUploadNote upload={view.newest} />
      {view.monthsError ? (
        <Alert action={<Button onClick={view.refetchMonths}>Повторити</Button>} severity="error">
          Не вдалося завантажити список місяців.
        </Alert>
      ) : view.monthsLoading ? (
        <Skeleton height={280} variant="rounded" />
      ) : (
        <>
          {months.length > 0 ? (
            <Appear order={1}>
              <SectionCard title={`Прихід і розхід по місяцях, шт · ${range}`}>
                <Typography color="text.secondary" variant="body2">
                  Синя лінія — залишок на кінець місяця (права шкала).
                </Typography>
                <StockMovesChart label="Прихід і розхід по місяцях" months={months} />
              </SectionCard>
            </Appear>
          ) : null}
          <Appear order={2}>
            <SectionCard title={`Що завантажилось по місяцях${range ? ` · ${range}` : ''}`}>
              <StockMonthsTable months={months} />
            </SectionCard>
          </Appear>
        </>
      )}
    </Stack>
  );
}
