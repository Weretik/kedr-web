import type { DeviationItem } from '../../entities/sales/sales-deviations';

/**
 * The panel «Графік» speaks in whole months (owner 2026-12-17: monthly analysis, one «зазвичай» as
 * on the dashed line): a running month is scaled to a whole month next to the whole-month usual.
 * The percent stays the same, as both sides are scaled by the same days.
 */
export function wholeMonthItem(item: DeviationItem): DeviationItem {
  if (item.isWholeMonth) return item;
  const current = item.months.find((month) => month.month === item.month)?.wholeMonthAmount;
  if (current === undefined) return item;
  return {
    ...item,
    current,
    usual: item.usualWholeMonth,
    mean: item.meanWholeMonth,
    difference: current - item.usualWholeMonth,
  };
}
