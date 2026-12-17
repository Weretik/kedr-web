/** «За місяць» or «За рік» (spec admin/reports/002 R-18). */
export type PeriodKind = 'month' | 'year';

/**
 * The chosen period of whole calendar months, kept in the address. A month is `from = to`; months
 * are first days, `YYYY-MM-01`.
 */
export interface SalesPeriod {
  kind: PeriodKind;
  year: number;
  from: string;
  to: string;
}

/** What the backend compared (KedrStore reports/002 I-1, I-2). */
export interface InsightPeriod {
  from: string;
  to: string;
  baseFrom: string;
  baseTo: string;
  hasLastYear: boolean;
  /** The last stored day of a running last month, else null. */
  runningUntil: string | null;
}

/** Rows per page of the insight tables (R-24). */
export const insightPageSizes = [25, 50, 100] as const;

/** The rows per page a report table opens with. */
export const insightDefaultPageSize = 50;
