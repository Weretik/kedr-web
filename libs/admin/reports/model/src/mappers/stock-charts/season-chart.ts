import { formatSeasonIndex } from '../stock-month/stock-format';
import { shortMonth } from '../stock-month/stock-month-text';

interface SalesMonthDollars {
  month: string;
  dollars: number;
  isPartial: boolean;
}

const indexOf = (month: string) => Number(month.slice(5, 7)) - 1;
const yearOf = (month: string) => Number(month.slice(0, 4));
const empty = () => Array.from({ length: 12 }, (): number | null => null);

/**
 * «Сезонність: оборот по місяцях» of «Що закупити» (spec admin/reports/003 R-31): last year grey,
 * this year green, the running month in its own pale series, the season line in % and the marks.
 */
export function seasonChartData(
  sales: readonly SalesMonthDollars[],
  season: readonly number[],
  buyMonth: string,
) {
  const years = [...new Set(sales.map((item) => yearOf(item.month)))].sort().slice(-2);
  const [first, second] = years.length === 2 ? years : [undefined, years[0]];
  const lastYear = empty();
  const thisYear = empty();
  const running = empty();
  sales.forEach((item) => {
    const index = indexOf(item.month);
    if (yearOf(item.month) === first) lastYear[index] = item.dollars;
    if (yearOf(item.month) !== second) return;
    if (item.isPartial) running[index] = item.dollars;
    else thisYear[index] = item.dollars;
  });
  const percents = season.map((value) => Math.round(value * 100));
  const peak = Math.max(...percents);
  return {
    labels: Array.from({ length: 12 }, (_, index) =>
      shortMonth(`2000-${String(index + 1).padStart(2, '0')}-01`),
    ),
    years,
    lastYear,
    thisYear,
    running,
    season: percents,
    buyIndex: indexOf(buyMonth),
    peakIndex: percents.indexOf(peak),
    /** The peak mark in words: «пік на 20 % більше», «пік у 3,5 раза більше». */
    peakText: `пік ${formatSeasonIndex(peak / 100)}`,
  };
}
