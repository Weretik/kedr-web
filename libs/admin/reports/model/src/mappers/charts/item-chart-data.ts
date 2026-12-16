import { formatShortMonth } from '../texts/report-format';

import type { DeviationItem } from '../../entities/sales-deviations';

/** Bars of the panel «Графік»: every stored month, the chosen one marked, and the «зазвичай» line. */
export interface ItemChartData {
  labels: string[];
  /** Whole-month values, so a running month is not a short bar. */
  values: number[];
  selected: string;
  usual: number;
}

export function itemChartData(item: DeviationItem): ItemChartData {
  const labels = item.months.map((month) => formatShortMonth(month.month));
  const index = item.months.findIndex((month) => month.month === item.month);
  return {
    labels,
    values: item.months.map((month) => month.wholeMonthAmount),
    selected: labels[index] ?? '',
    usual: item.usualWholeMonth,
  };
}
