import type { PeriodKind, SalesPeriod } from '../../entities/insights/sales-period';
import type { SalesMonth } from '../../entities/sales/sales-month';

/** A month of the period bar: a stored one, or an empty January… of «від». */
export type PeriodMonthOption = Pick<SalesMonth, 'month' | 'isWholeMonth'>;

const yearOf = (month: string) => Number(month.slice(0, 4));
const monthNumber = (month: string) => Number(month.slice(5, 7));
const firstDay = (year: number, month: number) => `${year}-${String(month).padStart(2, '0')}-01`;
const inYear = (months: readonly PeriodMonthOption[], year: number) =>
  months.filter((item) => yearOf(item.month) === year);

/** The stored years, newest first. */
export function periodYears(months: readonly PeriodMonthOption[]): number[] {
  return [...new Set(months.map((item) => yearOf(item.month)))].sort((a, b) => b - a);
}

/** The newest whole month of the year, else its newest stored month, else ''. */
export function newestMonthOf(months: readonly PeriodMonthOption[], year: number): string {
  const ofYear = inYear(months, year);
  const whole = ofYear.filter((item) => item.isWholeMonth);
  return (whole[whole.length - 1] ?? ofYear[ofYear.length - 1])?.month ?? '';
}

/** A month: `from = to`. */
export function monthPeriod(month: string): SalesPeriod {
  return { kind: 'month', year: yearOf(month), from: month, to: month };
}

/** January to the newest whole month of the year (R-18 default). */
export function yearPeriod(months: readonly PeriodMonthOption[], year: number): SalesPeriod {
  return { kind: 'year', year, from: firstDay(year, 1), to: newestMonthOf(months, year) };
}

/** «За місяць» opens the last month of the range; «За рік» the year of the month. */
export function changePeriodKind(
  period: SalesPeriod,
  kind: PeriodKind,
  months: readonly PeriodMonthOption[],
): SalesPeriod {
  if (kind === period.kind) return period;
  return kind === 'month' ? monthPeriod(period.to) : yearPeriod(months, period.year);
}

/** Another year: the same calendar month when it is stored, else the newest whole one. */
export function changePeriodYear(
  period: SalesPeriod,
  year: number,
  months: readonly PeriodMonthOption[],
): SalesPeriod {
  if (period.kind === 'year') return yearPeriod(months, year);
  const same = firstDay(year, monthNumber(period.to));
  const stored = inYear(months, year).some((item) => item.month === same);
  return monthPeriod(stored ? same : newestMonthOf(months, year));
}

export function changePeriodMonth(period: SalesPeriod, month: string): SalesPeriod {
  return { ...period, from: month, to: month };
}

/** «Місяці» from–to of a year; the other end follows so that `from ≤ to`. */
export function changePeriodRange(period: SalesPeriod, from: string, to: string): SalesPeriod {
  if (from === period.from) return { ...period, from: from > to ? to : from, to };
  return { ...period, from, to: from > to ? from : to };
}

/**
 * «від»: every month from January up to the newest stored month of the year (an unstored month
 * counts as zero, KedrStore I-1); «до» and «Місяць»: the stored months of the year.
 */
export function periodMonthOptions(months: readonly PeriodMonthOption[], year: number) {
  const to = inYear(months, year).map(({ isWholeMonth, month }) => ({ isWholeMonth, month }));
  const last = monthNumber(to[to.length - 1]?.month ?? firstDay(year, 1));
  const from = Array.from({ length: last }, (_, index): PeriodMonthOption => {
    const month = firstDay(year, index + 1);
    return { month, isWholeMonth: to.find((item) => item.month === month)?.isWholeMonth ?? true };
  });
  return { from, to };
}
