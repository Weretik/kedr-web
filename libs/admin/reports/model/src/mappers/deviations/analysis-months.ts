import type { SalesMonth } from '../../entities/sales/sales-month';

/**
 * Months «Огляд» and «Провисання» analyse: whole months only (owner 2026-12-17: monthly analysis,
 * data is uploaded at the end of a month; a running month always looks like a fall).
 */
export function analysisMonths(months: readonly SalesMonth[]): SalesMonth[] {
  return months.filter((month) => month.isWholeMonth);
}

/** The month from the address when it is a whole stored month, else the newest whole month. */
export function chosenAnalysisMonth(fromAddress: string, months: readonly SalesMonth[]): string {
  if (months.some((month) => month.month === fromAddress)) return fromAddress;
  return months[months.length - 1]?.month ?? '';
}
