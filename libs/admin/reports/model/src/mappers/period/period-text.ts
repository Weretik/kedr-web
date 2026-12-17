import { formatMonthTitle } from '../texts/report-format';

import type { PeriodMonthOption } from './period-change';
import type { SalesPeriod } from '../../entities/insights/sales-period';

const genitive = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];
const short = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];

const indexOf = (month: string) => Number(month.slice(5, 7)) - 1;
const lower = (month: string) => formatMonthTitle(month).toLowerCase();
const isSingleMonth = (period: SalesPeriod) => period.from === period.to;

/** The green plate: «Листопад 2026» · «проти листопада 2025» (R-18). */
export function periodPlate(period: SalesPeriod, hasLastYear = true) {
  const base = period.year - 1;
  const title = isSingleMonth(period)
    ? `${formatMonthTitle(period.to)} ${period.year}`
    : `${formatMonthTitle(period.from)} – ${lower(period.to)} ${period.year}`;
  const months = isSingleMonth(period)
    ? genitive[indexOf(period.to)]
    : `${genitive[indexOf(period.from)]} – ${genitive[indexOf(period.to)]}`;
  return { title, compare: hasLastYear ? `проти ${months} ${base}` : 'минулого року ще немає' };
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
