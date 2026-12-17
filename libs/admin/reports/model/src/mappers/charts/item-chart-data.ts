import { formatMonthName, formatShortMonth } from '../texts/report-format';

import type { DeviationItem } from '../../entities/sales/sales-deviations';

/**
 * Bars of the panel «Графік»: every stored month, the lowest red and the highest green (owner
 * 2026-12-17), the chosen month marked, and the «зазвичай» line.
 */
export interface ItemChartData {
  /** Month names when all months are of one year («січ»), else with the year («січ 26»). */
  labels: string[];
  /** Whole-month values, so a running month is not a short bar. */
  values: number[];
  selected: string;
  lowest: string;
  highest: string;
  /** The month that still runs: pale, never the lowest or the highest (owner 2026-12-17). */
  running: string;
  /** «Зазвичай»: the median whole month; `mean` the average one (owner 2026-12-17: both). */
  usual: number;
  mean: number;
  /** More than one year: the axis labels are turned to fit. */
  manyYears: boolean;
}

export function itemChartData(item: DeviationItem): ItemChartData {
  const years = new Set(item.months.map((month) => month.month.slice(0, 4)));
  const manyYears = years.size > 1;
  const labels = item.months.map((month) =>
    manyYears ? formatShortMonth(month.month) : formatMonthName(month.month),
  );
  const values = item.months.map((month) => month.wholeMonthAmount);
  const index = item.months.findIndex((month) => month.month === item.month);
  // Only whole months compete for the lowest and the highest.
  const whole = item.months.flatMap((month, i) => (month.isWholeMonth ? [i] : []));
  const pick = (better: (a: number, b: number) => boolean) =>
    whole.length > 1
      ? (labels[
          whole.reduce((best, i) => (better(values[i] ?? 0, values[best] ?? 0) ? i : best))
        ] ?? '')
      : '';
  const runningIndex = item.months.findIndex((month) => !month.isWholeMonth);
  return {
    labels,
    values,
    selected: labels[index] ?? '',
    lowest: pick((a, b) => a < b),
    highest: pick((a, b) => a > b),
    running: labels[runningIndex] ?? '',
    usual: item.usualWholeMonth,
    mean: item.meanWholeMonth,
    manyYears,
  };
}
