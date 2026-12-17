import type { DiscrepancyMonth } from '../../entities/stock-data/stock-discrepancies';
import type { StockTone } from '../stock-texts/slow-reason';

/** Months of stock: red past 6, amber past 2 (spec admin/reports/003 R-32). */
export function coverTone(months: number | null): StockTone {
  if (months === null) return 'neutral';
  if (months > 6) return 'bad';
  return months > 2 ? 'warn' : 'good';
}

/** The fill of a cover bar in % of its scale (21 months on the summary and turnover pages). */
export function coverBar(months: number | null, scale: number) {
  const width = months === null ? 0 : Math.min(100, Math.round((months / scale) * 100));
  return { width, tone: coverTone(months) };
}

export type DiscrepancyTone = 'more' | 'big' | 'less' | 'none';

/** A cell per month of «Розбіжності»: outgoing − sold, dark red from 50, blue when sold more. */
export function discrepancyCells(
  row: { months: readonly DiscrepancyMonth[] },
  months: readonly string[],
) {
  return months.map((month) => {
    const found = row.months.find((item) => item.month === month);
    if (!found) return { month, label: '·', tone: 'none' as DiscrepancyTone };
    const difference = found.outgoing - found.sold;
    const tone: DiscrepancyTone =
      difference < 0 ? 'less' : difference >= 50 ? 'big' : difference > 0 ? 'more' : 'none';
    const label = difference > 0 ? `+${difference}` : difference < 0 ? `−${-difference}` : '0';
    return { month, label, tone };
  });
}

/** The rows of one page of a list the page holds whole (page from 1). */
export function pageOf<T>(items: readonly T[], page: number, pageSize: number): T[] {
  return items.slice((page - 1) * pageSize, page * pageSize);
}

/** The group whose stock lasts longest; null when no group sells. */
export function longestGroup<T extends { coverMonths: number | null }>(
  groups: readonly T[],
): T | null {
  return groups.reduce<T | null>(
    (best, group) =>
      group.coverMonths !== null && (best === null || group.coverMonths > (best.coverMonths ?? 0))
        ? group
        : best,
    null,
  );
}
