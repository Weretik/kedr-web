import type { SalesMonth } from '../../entities/sales/sales-month';

/**
 * The month «Огляд» and «Провисання» open: the one from the address when it is stored, else the
 * newest whole month (owner 2026-12-17: monthly analysis; the running month stays in the picker,
 * marked «неповний»), else the newest stored.
 */
export function chosenAnalysisMonth(fromAddress: string, months: readonly SalesMonth[]): string {
  if (months.some((month) => month.month === fromAddress)) return fromAddress;
  const whole = months.filter((month) => month.isWholeMonth);
  return (whole[whole.length - 1] ?? months[months.length - 1])?.month ?? '';
}

/** The month to open after the year changes: the same month number if stored, else the newest whole one. */
export function monthInYear(months: readonly SalesMonth[], year: number, current: string): string {
  const same = `${year}${current.slice(4)}`;
  const ofYear = months.filter((month) => month.month.startsWith(`${year}-`));
  return chosenAnalysisMonth(same, ofYear);
}

/** The API lists months newest first; the pickers and the default need them oldest first. */
export function oldestFirst(months: readonly SalesMonth[]): SalesMonth[] {
  return [...months].sort((a, b) => a.month.localeCompare(b.month));
}
