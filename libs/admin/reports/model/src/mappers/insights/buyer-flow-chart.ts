import { formatMonthName, formatShortMonth } from '../texts/report-format';

import type { BuyerFlowMonth } from '../../entities/insights/buyer-flow';

export interface BuyerFlowChartData {
  labels: string[];
  newValues: number[];
  /** Below zero, so the lost buyers hang down. */
  lostValues: number[];
  /** Under each month label: new minus lost, «+3», «−1» or «0». */
  differences: Record<string, string>;
  /** The label of a running last month (drawn pale), else null. */
  running: string | null;
}

/** «Прийшли і пішли по місяцях» (R-20): one column per month of the period. */
export function buyerFlowChartData(
  months: readonly BuyerFlowMonth[],
  runningUntil: string | null,
): BuyerFlowChartData {
  const years = new Set(months.map((item) => item.month.slice(0, 4)));
  const label = years.size > 1 ? formatShortMonth : formatMonthName;
  const labels = months.map((item) => label(item.month));
  const last = months[months.length - 1];
  return {
    labels,
    newValues: months.map((item) => item.new),
    lostValues: months.map((item) => (item.lost > 0 ? -item.lost : 0)),
    differences: Object.fromEntries(
      months.map((item, index) => {
        const net = item.new - item.lost;
        return [labels[index], net > 0 ? `+${net}` : net < 0 ? `−${-net}` : '0'];
      }),
    ),
    running: runningUntil && last ? label(last.month) : null,
  };
}
