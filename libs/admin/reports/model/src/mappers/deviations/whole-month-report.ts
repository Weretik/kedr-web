import type { DeviationRow, SalesDeviations } from '../../entities/sales/sales-deviations';

const dayMs = 24 * 60 * 60 * 1000;
const dayOf = (date: string) => Date.parse(`${date.slice(0, 10)}T00:00:00Z`);

/** Days of the month over the days uploaded: 31 / 16 for 1–16 December. */
export function wholeMonthFactor(
  report: Pick<SalesDeviations, 'month' | 'periodFrom' | 'periodTo'>,
): number {
  const [year = 0, month = 1] = report.month.slice(0, 7).split('-').map(Number);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const uploaded = Math.round((dayOf(report.periodTo) - dayOf(report.periodFrom)) / dayMs) + 1;
  return uploaded > 0 && uploaded < days ? days / uploaded : 1;
}

/**
 * A running month in whole months (owner 2026-12-17: monthly analysis, one «зазвичай» everywhere):
 * every amount is scaled to the whole month, the same way the panel «Графік» and its dashed line are.
 * Percents and the rows' order stay, as both sides are scaled alike.
 */
export function wholeMonthReport(report: SalesDeviations): SalesDeviations {
  if (report.isWholeMonth) return report;
  const factor = wholeMonthFactor(report);
  const scale = (row: DeviationRow): DeviationRow => ({
    ...row,
    usual: row.usual * factor,
    current: row.current * factor,
    difference: row.difference * factor,
  });
  return {
    ...report,
    sagging: report.sagging.map(scale),
    overNorm: report.overNorm.map(scale),
    rare: report.rare.map(scale),
  };
}
