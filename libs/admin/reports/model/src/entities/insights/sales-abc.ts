/** Rows of «ABC і великі покупці»: products or buyers (backend R-19). */
export type AbcSubject = 'products' | 'buyers';

/** A: the rows before 80 % of the turnover, B: before 95 %, C: the rest. */
export type AbcClass = 'A' | 'B' | 'C';

export const abcClasses: readonly AbcClass[] = ['A', 'B', 'C'];

/** Rows per page of the ABC table (admin `TablePagination`). */
export const insightPageSizes = [25, 50, 100] as const;

export interface AbcClassSummary {
  class: AbcClass;
  count: number;
  turnover: number;
  /** Percent of the period turnover. */
  share: number;
}

/** A point of the Pareto curve: the cumulative share after the row of this rank. */
export interface AbcParetoPoint {
  rank: number;
  cumulativeShare: number;
}

export interface AbcTopBuyer {
  key: string;
  name: string;
  code: string | null;
  turnover: number;
  share: number;
}

/** «Залежність від великих покупців»: only for buyers. */
export interface AbcConcentration {
  top10Share: number;
  next40Share: number;
  restShare: number;
  restCount: number;
  /** The same top-10 share a year earlier; null without last year. */
  lastYearTop10Share: number | null;
  topBuyers: AbcTopBuyer[];
}

export interface AbcRow {
  rank: number;
  key: string;
  name: string;
  code: string | null;
  class: AbcClass;
  turnover: number;
  share: number;
  cumulativeShare: number;
  /** Its class over the same months a year earlier; null when not sold then. */
  lastYearClass: AbcClass | null;
}

export interface SalesAbc {
  from: string;
  to: string;
  subject: AbcSubject;
  hasLastYear: boolean;
  turnover: number;
  lastYearTurnover: number | null;
  classes: AbcClassSummary[];
  pareto: AbcParetoPoint[];
  concentration: AbcConcentration | null;
  items: AbcRow[];
  page: number;
  pageSize: number;
  total: number;
}

export interface SalesAbcFilter {
  /** First days of the first and the last month of the period, `YYYY-MM-DD`. */
  from: string;
  to: string;
  subject: AbcSubject;
  class: AbcClass;
  search: string;
  page: number;
  pageSize: number;
}
