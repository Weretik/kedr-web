import type { InsightPeriod } from './sales-period';

/** Card of «Нові й втрачені» (KedrStore reports/002 R-18). */
export type BuyerFlowGroup = 'new' | 'returned' | 'lost' | 'regular';

export const buyerFlowGroups: readonly BuyerFlowGroup[] = ['new', 'returned', 'lost', 'regular'];

/** «Втрачений, якщо не бере» N months: 2–12, 3 by default. */
export const lostAfterLimits = { min: 2, max: 12, fallback: 3 } as const;

/** «2»…«12»: the months «Втрачений, якщо не бере» may take. */
export const lostAfterOptions: readonly number[] = Array.from(
  { length: lostAfterLimits.max - lostAfterLimits.min + 1 },
  (_, index) => lostAfterLimits.min + index,
);

export interface BuyerFlowSummaryGroup {
  count: number;
  /** New, returned, regular: their period dollars; lost: the 12 months up to the last purchase. */
  turnover: number;
  /** Regular only: the share of the period turnover, a percent. */
  share: number | null;
}

export interface BuyerFlowMonth {
  month: string;
  new: number;
  lost: number;
}

export interface BuyerFlowRow {
  key: string;
  name: string;
  code: string | null;
  firstMonth: string;
  lastMonth: string;
  lostMonth: string | null;
  turnover: number;
  /** Of the 12 months up to the last purchase. */
  monthsBought: number;
  topProduct: string | null;
}

export interface BuyerFlow {
  period: InsightPeriod;
  lostAfter: number;
  group: BuyerFlowGroup;
  periodTurnover: number;
  summary: Record<BuyerFlowGroup, BuyerFlowSummaryGroup>;
  months: BuyerFlowMonth[];
  rows: BuyerFlowRow[];
  page: number;
  pageSize: number;
  total: number;
}

export interface BuyerFlowFilter {
  from: string;
  to: string;
  lostAfter: number;
  group: BuyerFlowGroup;
  search: string;
  page: number;
  pageSize: number;
}
