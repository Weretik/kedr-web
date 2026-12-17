import { salesValue } from './sales-chart-data';
import { formatMonthName } from '../texts/report-format';

import type { MonthSales } from '../../entities/sales/sales-by-month';
import type { DeviationMeasure } from '../../entities/sales/sales-deviations';

/** The chosen year's months next to the same months a year earlier (owner 2026-12-17). */
export interface YearCompareData {
  labels: string[];
  current: number[];
  /** Null for a month of last year that is not stored. */
  lastYear: (number | null)[];
  hasLastYear: boolean;
  /** Index of the month that still runs (the calendar month of today), or -1. */
  running: number;
}

/** Years that have stored months, newest first. */
export function storedYears(months: readonly string[]): number[] {
  return [...new Set(months.map((month) => Number(month.slice(0, 4))))].sort((a, b) => b - a);
}

/** The stored months of one year, oldest first. */
export function monthsOfYear(months: readonly string[], year: number): string[] {
  return months.filter((month) => month.startsWith(`${year}-`));
}

const shiftYear = (month: string, years: number) =>
  `${Number(month.slice(0, 4)) + years}${month.slice(4)}`;

/** «2026-12-01» for any day of December 2026. */
export function monthOf(day: Date): string {
  return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-01`;
}

/**
 * Totals of each month of `year` and of the same month a year earlier, in the chosen measure;
 * `runningMonth` (the calendar month of today) is marked, its bar is not a whole month yet.
 */
export function yearCompare(
  months: readonly string[],
  totals: readonly MonthSales[],
  year: number,
  measure: DeviationMeasure,
  runningMonth = '',
): YearCompareData {
  const value = (month: string) => {
    const item = totals.find((entry) => entry.month === month);
    return item ? salesValue(item.quantity, item.turnover, measure) : 0;
  };
  const shown = monthsOfYear(months, year);
  const lastYear = shown.map((month) => {
    const earlier = shiftYear(month, -1);
    return months.includes(earlier) ? value(earlier) : null;
  });
  return {
    labels: shown.map(formatMonthName),
    current: shown.map(value),
    lastYear,
    hasLastYear: lastYear.some((item) => item !== null),
    running: shown.indexOf(runningMonth),
  };
}
