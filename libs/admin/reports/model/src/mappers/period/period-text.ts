import { formatMonthTitle } from '../texts/report-format';

import type { PeriodMonthOption } from './period-change';
import type { SalesPeriod } from '../../entities/insights/sales-period';

const instrumental = [
  'січнем',
  'лютим',
  'березнем',
  'квітнем',
  'травнем',
  'червнем',
  'липнем',
  'серпнем',
  'вереснем',
  'жовтнем',
  'листопадом',
  'груднем',
];
const short = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];

const indexOf = (month: string) => Number(month.slice(5, 7)) - 1;
const lower = (month: string) => formatMonthTitle(month).toLowerCase();
const isSingleMonth = (period: SalesPeriod) => period.from === period.to;

/**
 * The line under the page title (owner 2026-12-17: no plate repeating the chosen dates, only what
 * the panel does not say): «Порівнюємо з листопадом 2025.», «Порівнюємо з січнем – листопадом 2025.»
 */
export function periodNote(period: SalesPeriod, hasLastYear = true): string {
  if (!hasLastYear) return `За ${period.year - 1} рік даних немає, порівнювати нема з чим.`;
  const months = isSingleMonth(period)
    ? instrumental[indexOf(period.to)]
    : `${instrumental[indexOf(period.from)]} – ${instrumental[indexOf(period.to)]}`;
  return `Порівнюємо з ${months} ${period.year - 1}.`;
}

/** Block titles: «Нові за листопад», «Нові за 2026», «Нові за бер – тра 2026». */
export function periodFor(period: SalesPeriod): string {
  if (isSingleMonth(period)) return `за ${lower(period.to)}`;
  if (indexOf(period.from) === 0) return `за ${period.year}`;
  return `за ${short[indexOf(period.from)]} – ${short[indexOf(period.to)]} ${period.year}`;
}

/** Cards: «листопад 2026», «січ – лис 2026». */
export function periodShort(period: SalesPeriod): string {
  if (isSingleMonth(period)) return `${lower(period.to)} ${period.year}`;
  return `${short[indexOf(period.from)]} – ${short[indexOf(period.to)]} ${period.year}`;
}

/** A month in the period bar; a running month is «Грудень (неповний)». */
export function monthOptionLabel(month: PeriodMonthOption): string {
  return `${formatMonthTitle(month.month)}${month.isWholeMonth ? '' : ' (неповний)'}`;
}
