import type { YearOverYearMonth } from '../../entities/insights/year-over-year';

interface DifferenceRow {
  key: string;
  name: string;
  difference: number;
}

/** «Найбільше виросли / впали, $»: bar widths in percent of the biggest change of the list. */
export function differenceBars<T extends DifferenceRow>(rows: readonly T[]) {
  const biggest = Math.max(0, ...rows.map((item) => Math.abs(item.difference)));
  return rows.map((item) => ({
    ...item,
    width: biggest > 0 ? Math.round((Math.abs(item.difference) / biggest) * 100) : 0,
  }));
}

/** The small paired bars of a row: last year and this year, heights in percent of its top month. */
export function pairedMonthBars(months: readonly YearOverYearMonth[]): YearOverYearMonth[] {
  const top = Math.max(0, ...months.flatMap((item) => [item.base, item.current]));
  const scale = (value: number) => (top > 0 ? Math.round((Math.max(0, value) / top) * 100) : 0);
  return months.map((item) => ({
    month: item.month,
    base: scale(item.base),
    current: scale(item.current),
  }));
}

/**
 * The month «Графік» opens: the newest month of the period the row sold in, because the panel
 * shows one month against the usual (KedrStore reports/001 R-16).
 */
export function rowChartMonth(months: readonly YearOverYearMonth[], periodTo: string): string {
  const sold = months.filter((item) => item.current > 0);
  return sold[sold.length - 1]?.month ?? periodTo;
}
