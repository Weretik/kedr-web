import { formatMonthTitle } from '../texts/report-format';

import type { PeriodMonthOption } from './period-change';
import type { SalesPeriod } from '../../entities/insights/sales-period';

const short = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];

const indexOf = (month: string) => Number(month.slice(5, 7)) - 1;
const lower = (month: string) => formatMonthTitle(month).toLowerCase();
const isSingleMonth = (period: SalesPeriod) => period.from === period.to;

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
