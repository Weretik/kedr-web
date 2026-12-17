import { salesUploadText } from './sales-upload-text';
import { stockUploadText } from './stock-upload-text';
import { isUploadPending } from './upload-status';
import { formatSalesMonth } from '../texts/report-format';
import { countOf } from '../upload-checks/upload-overview';

import type { SalesUpload } from '../../entities/sales/sales-upload';
import type { StockUpload } from '../../entities/stock-data/stock-month';
import type { UploadLink } from '../upload-checks/upload-overview';

/** The status chip of «Останнє завантаження»: «✓ Оброблено», «Є зауваження», refused, waiting. */
export type LatestUploadStatus = 'done' | 'remarks' | 'failed' | 'pending';

/** The newest file in one line, with the months it stored behind «Деталі» (spec 003 R-36). */
export interface LatestUpload {
  status: LatestUploadStatus;
  fileName: string;
  /** «17 грудня, 21:40 · 12 вкладок · 118 175 рядків», the reason of a refusal, or the wait. */
  line: string;
  details: { label: string; value: string }[];
  /** «Усього»: «118 175 рядків · 657 покупців · 1 113 товарів». */
  total: string | null;
  remarks: string[];
  link: UploadLink | null;
}

const kyiv = { timeZone: 'Europe/Kyiv' } as const;
const dayFormat = new Intl.DateTimeFormat('uk-UA', { ...kyiv, day: 'numeric', month: 'long' });
const timeFormat = new Intl.DateTimeFormat('uk-UA', {
  ...kyiv,
  hour: '2-digit',
  hourCycle: 'h23',
  minute: '2-digit',
});

const rowsText = (rows: number) => countOf(rows, 'рядок', 'рядки', 'рядків');
const tabsText = (tabs: number) => countOf(tabs, 'вкладка', 'вкладки', 'вкладок');
const when = (value: string) => {
  const date = new Date(value);
  return `${dayFormat.format(date)}, ${timeFormat.format(date)}`;
};

type AnyUpload = Pick<SalesUpload, 'fileName' | 'status' | 'error' | 'receivedAt' | 'finishedAt'>;

/** The waiting and refused files look the same for both kinds. */
const unfinished = (upload: AnyUpload): LatestUpload | null => {
  const base = { fileName: upload.fileName, details: [], total: null, remarks: [], link: null };
  if (isUploadPending(upload))
    return { ...base, status: 'pending', line: 'обробляємо, сторінка оновиться сама' };
  if (upload.status === 'failed')
    return { ...base, status: 'failed', line: upload.error ?? 'Файл не вдалося прочитати.' };
  return null;
};

const stored = (
  upload: AnyUpload,
  months: { month: string; rows: number }[],
  rows: number,
  rest: Pick<LatestUpload, 'total' | 'remarks' | 'link'>,
): LatestUpload => ({
  status: rest.remarks.length ? 'remarks' : 'done',
  fileName: upload.fileName,
  line: [
    when(upload.finishedAt ?? upload.receivedAt),
    ...(months.length ? [tabsText(months.length), rowsText(rows)] : []),
  ].join(' · '),
  details: [...months]
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((item) => ({ label: formatSalesMonth(item.month), value: rowsText(item.rows) })),
  ...rest,
});

/** The newest sales file of «Завантаження даних» (spec admin/reports/003 R-36). */
export function latestSalesUpload(upload: SalesUpload | null): LatestUpload | null {
  if (!upload) return null;
  const result = upload.result;
  if (!result)
    return unfinished(upload) ?? stored(upload, [], 0, { total: null, remarks: [], link: null });
  return stored(
    upload,
    result.months.map((item) => ({ month: item.month, rows: item.lines })),
    result.lines,
    {
      total: [
        rowsText(result.lines),
        countOf(result.buyers, 'покупець', 'покупці', 'покупців'),
        countOf(result.products, 'товар', 'товари', 'товарів'),
      ].join(' · '),
      remarks: salesUploadText(result).remarks,
      link:
        result.unlinkedProducts + result.unlinkedBuyers > 0
          ? { to: 'nameLinks', label: 'Звʼязати назви' }
          : null,
    },
  );
}

/** The newest movement file of «Завантаження даних» (spec admin/reports/003 R-36). */
export function latestStockUpload(upload: StockUpload | null): LatestUpload | null {
  if (!upload) return null;
  const result = upload.result;
  if (!result)
    return unfinished(upload) ?? stored(upload, [], 0, { total: null, remarks: [], link: null });
  return stored(upload, result.months, result.rows, {
    total: `${rowsText(result.rows)} · ${countOf(result.codes, 'код', 'коди', 'кодів')}`,
    remarks: stockUploadText(result).remarks,
    link: null,
  });
}
