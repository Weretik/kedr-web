import { formatChange, formatDays } from '../stock-month/stock-format';
import { monthGenitive, monthIn, shortMonth } from '../stock-month/stock-month-text';

import type { SummarySeriesMonth } from '../../entities/stock-analysis/stock-summary';
import type { StockTone } from '../stock-texts/slow-reason';

const toIndex = (values: number[]) => {
  const base = values[0] ?? 0;
  return values.map((value) => (base > 0 ? Math.round((value / base) * 100) : 100));
};

/** «Склад і продажі з початку року»: January = 100 % (spec admin/reports/003 R-28). */
export function indexSeries(series: readonly SummarySeriesMonth[]) {
  return {
    labels: series.map((item) => shortMonth(item.month)),
    stock: toIndex(series.map((item) => item.stockDollars)),
    sales: toIndex(series.map((item) => item.salesDollars)),
  };
}

const change = (from: number, to: number) => (from > 0 ? to / from - 1 : null);

/**
 * The note under the chart: stock and sales since the month two before the chosen one; red when
 * the stock grows faster than the sales.
 */
export function summaryTrendNote(
  series: readonly SummarySeriesMonth[],
  days: { now: number | null; before: number | null },
): { text: string; tone: StockTone } | null {
  if (series.length < 3) return null;
  const from = series[series.length - 3];
  const to = series[series.length - 1];
  if (!from || !to) return null;
  const stock = change(from.stockDollars, to.stockDollars);
  const sales = change(from.salesDollars, to.salesDollars);
  const daysText =
    days.now === null
      ? ''
      : ` Товару на складі — на ${formatDays(days.now)} продажів${days.before === null ? '' : ` (у ${monthIn(from.month)} було ${Math.round(days.before)})`}.`;
  return {
    text: `З ${monthGenitive(from.month)} склад ${formatChange(stock)}, продажі ${formatChange(sales)}.${daysText}`,
    tone: (stock ?? 0) > (sales ?? 0) ? 'bad' : 'info',
  };
}

/** The last value against the one before and whether it is the highest of the list. */
export function lastChange(values: readonly number[]): { change: number | null; highest: boolean } {
  const last = values[values.length - 1];
  const before = values[values.length - 2];
  if (last === undefined) return { change: null, highest: false };
  return {
    change: before ? last / before - 1 : null,
    highest: values.length > 1 && values.every((value) => value <= last),
  };
}
