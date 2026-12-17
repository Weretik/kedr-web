import type { StockListFilter, StockPage, StockProductRef } from './stock-filter';

/** «Розхід більший» (more), «Продано більше» (less) or both (spec admin/reports/003 R-33). */
export const discrepancyDirections = ['more', 'less'] as const;
export type DiscrepancyDirection = (typeof discrepancyDirections)[number];

/** Outgoing minus sold of one month. */
export interface DiscrepancyMonth {
  month: string;
  difference: number;
}

/** Why the backend thinks a product disagrees (KedrStore S-15). */
export const discrepancyReasons = [
  'soldWithoutOut',
  'bigOutWithoutSale',
  'moreOut',
  'moreSold',
] as const;
export type DiscrepancyReason = (typeof discrepancyReasons)[number];

export interface DiscrepancyRow extends StockProductRef {
  outgoing: number;
  sold: number;
  /** Outgoing minus sold over the period; negative = sold more. */
  difference: number;
  dollars: number;
  reason: DiscrepancyReason;
  /** Only the months that disagree. */
  months: DiscrepancyMonth[];
}

export interface DiscrepancyTotal {
  count: number;
  quantity: number;
  dollars: number;
}

/** «Розбіжності»: movement outgoing against sales over the window of 12 months up to the chosen one. */
export interface StockDiscrepancies extends StockPage<DiscrepancyRow> {
  from: string;
  to: string;
  more: DiscrepancyTotal;
  less: DiscrepancyTotal;
  /** The month with most disagreeing products and its share of all of them, 0–100. */
  peak: { month: string; count: number; share: number } | null;
  byMonth: { month: string; count: number }[];
}

export interface StockDiscrepanciesFilter extends StockListFilter {
  direction: DiscrepancyDirection;
}
