import { formatMonthName, formatShortMonth } from '../texts/report-format';

import type { DeviationItem } from '../../entities/sales-deviations';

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
  usual: number;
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
  const at = (value: number) => labels[values.indexOf(value)] ?? '';
  return {
    labels,
    values,
    selected: labels[index] ?? '',
    lowest: values.length > 1 ? at(Math.min(...values)) : '',
    highest: values.length > 1 ? at(Math.max(...values)) : '',
    usual: item.usualWholeMonth,
    manyYears,
  };
}
