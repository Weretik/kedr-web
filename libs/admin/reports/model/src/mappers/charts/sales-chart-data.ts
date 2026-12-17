import type { MonthSales } from '../../entities/sales/sales-by-month';
import type { DeviationMeasure } from '../../entities/sales/sales-deviations';

const axisFormat = new Intl.NumberFormat('uk-UA', {
  notation: 'compact',
  compactDisplay: 'short',
  maximumFractionDigits: 1,
});

/** A short chart axis label: «800», «12,5 тис.»; the bar tooltip keeps the exact amount. */
export function formatAxisNumber(value: number): string {
  return axisFormat.format(value);
}

/** One month (or the total) of a product in the chosen measure: pieces, or dollars only (owner 2026-12-16). */
export function salesValue(
  quantity: number,
  turnover: readonly { currency: string; amount: number }[],
  measure: DeviationMeasure,
): number {
  if (measure === 'quantity') return quantity;
  return turnover.find((item) => item.currency === 'USD')?.amount ?? 0;
}

/** The chosen measure in each month, in the order of `months`, zero where none sold. */
export function valuesByMonth(
  months: readonly string[],
  sales: readonly MonthSales[],
  measure: DeviationMeasure,
): number[] {
  return months.map((month) => {
    const item = sales.find((entry) => entry.month === month);
    return item ? salesValue(item.quantity, item.turnover, measure) : 0;
  });
}
