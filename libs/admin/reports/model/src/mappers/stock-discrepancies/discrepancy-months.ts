import type { StockDiscrepancies } from '../../entities/stock-data/stock-discrepancies';

/** How many months the «по місяцях» chart covers, up to the chosen one. */
export const discrepancyChartMonths = 12;

type MonthCount = StockDiscrepancies['byMonth'][number];

export interface DiscrepancyMonthsView {
  /** The stored months of the window, oldest first. */
  months: MonthCount[];
  /** The chart and the «Найбільше розбіжностей» card need at least two months to compare. */
  showChart: boolean;
  /** The peak month inside the window; null when the chart is hidden. */
  peak: StockDiscrepancies['peak'];
}

const monthNumber = (month: string) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5, 7));

/**
 * The months of «Товари з розбіжностями по місяцях» (owner 2026-12-17): the twelve months up to the
 * chosen one, whatever is stored; with fewer than two of them a one-bar chart and a «100 %» peak
 * say nothing, so both are hidden.
 */
export function discrepancyMonths(
  report: Pick<StockDiscrepancies, 'to' | 'byMonth' | 'peak'>,
): DiscrepancyMonthsView {
  const last = monthNumber(report.to);
  const months = report.byMonth
    .filter((item) => {
      const at = monthNumber(item.month);
      return at <= last && at > last - discrepancyChartMonths;
    })
    .sort((a, b) => monthNumber(a.month) - monthNumber(b.month));
  const showChart = months.length >= 2;
  const peak =
    showChart && report.peak && months.some((item) => item.month === report.peak?.month)
      ? report.peak
      : null;
  return { months, showChart, peak };
}
