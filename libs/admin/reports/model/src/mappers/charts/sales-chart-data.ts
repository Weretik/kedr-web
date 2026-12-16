import type { MonthSales } from '../../entities/sales-by-month';

/** The turnover of one currency in every month; currencies are never added together. */
export interface CurrencySeries {
  currency: string;
  values: number[];
}

/**
 * One series per currency over all months, hryvnia first, zero where a month has no sales (R-11).
 * A currency with no turnover in any month gets no series: its chart would be empty.
 */
export function turnoverByCurrency(
  months: readonly string[],
  sales: readonly MonthSales[],
): CurrencySeries[] {
  const currencies = [...new Set(sales.flatMap((month) => month.turnover.map((t) => t.currency)))];
  currencies.sort((a, b) => (a === 'USD' ? 1 : 0) - (b === 'USD' ? 1 : 0) || a.localeCompare(b));
  return currencies
    .map((currency) => ({
      currency,
      values: months.map(
        (month) =>
          sales
            .find((item) => item.month === month)
            ?.turnover.find((amount) => amount.currency === currency)?.amount ?? 0,
      ),
    }))
    .filter((series) => series.values.some((value) => value !== 0));
}

const axisFormat = new Intl.NumberFormat('uk-UA', {
  notation: 'compact',
  compactDisplay: 'short',
  maximumFractionDigits: 1,
});

/** A short chart axis label: «800», «12,5 тис.»; the bar tooltip keeps the exact amount. */
export function formatAxisNumber(value: number): string {
  return axisFormat.format(value);
}

/** Pieces sold in each month, in the order of `months`, zero where none sold. */
export function quantityByMonth(months: readonly string[], sales: readonly MonthSales[]): number[] {
  return months.map((month) => sales.find((item) => item.month === month)?.quantity ?? 0);
}
