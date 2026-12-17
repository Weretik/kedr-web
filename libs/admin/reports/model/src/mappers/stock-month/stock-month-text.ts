import { formatMonthTitle } from '../texts/report-format';

import type { PeriodMonthOption } from '../period/period-change';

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

const locative = [
  'січні',
  'лютому',
  'березні',
  'квітні',
  'травні',
  'червні',
  'липні',
  'серпні',
  'вересні',
  'жовтні',
  'листопаді',
  'грудні',
];
const short = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];

const indexOf = (month: string) => Number(month.slice(5, 7)) - 1;
const yearOf = (month: string) => month.slice(0, 4);

/** «вересня»: «З вересня». */
export function monthGenitive(month: string): string {
  return genitive[indexOf(month)] ?? '';
}

/** «листопада 2027»: after «до», «на кінець». */
export function monthYearGenitive(month: string): string {
  return `${genitive[indexOf(month)]} ${yearOf(month)}`;
}

/** «на кінець листопада 2026»: every «Склад» block title names it (R-26). */
export function stockEndTitle(month: string): string {
  return `на кінець ${monthYearGenitive(month)}`;
}

/** «до січня»: the buy month of «Що закупити». */
export function stockForMonth(month: string): string {
  return `до ${genitive[indexOf(month)]}`;
}

/** The first day of the next month. */
export function monthOfAfter(month: string): string {
  const year = Number(yearOf(month));
  const index = indexOf(month) + 1;
  const next = index === 12 ? { year: year + 1, month: 1 } : { year, month: index + 1 };
  return `${next.year}-${String(next.month).padStart(2, '0')}-01`;
}

/**
 * The line under a «Склад» page title, only when it adds something the month select does not say
 * (owner 2026-12-17): the chosen running month is not over yet.
 */
export function stockNote(month: string, options: readonly PeriodMonthOption[]): string | null {
  const running = options.find((item) => !item.isWholeMonth);
  if (running?.month !== month) return null;
  return `${formatMonthTitle(month)} ще не закінчився: залишок на останнє завантаження.`;
}

/** «листопаді»: «у листопаді», «Що вирішити в грудні». */
export function monthIn(month: string): string {
  return locative[indexOf(month)] ?? '';
}

/** «кві 2026»: a last sale or a chip. */
export function shortMonthYear(month: string): string {
  return `${short[indexOf(month)]} ${yearOf(month)}`;
}

/** «кві»: a narrow column or chip. */
export function shortMonth(month: string): string {
  return short[indexOf(month)] ?? '';
}
