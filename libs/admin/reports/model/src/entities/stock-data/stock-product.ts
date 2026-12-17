import type { StockProductRef } from './stock-filter';

/** What a product's stock says (spec admin/reports/003 R-34); `ok` has no note. */
export const stockStatuses = [
  'noSales',
  'overYear',
  'overbought',
  'underbought',
  'toOrder',
  'ok',
] as const;
export type StockStatus = (typeof stockStatuses)[number];

/** The last incoming batch and what sold per month before it. */
export interface StockBatch {
  month: string;
  quantity: number;
  /** Sold per month before the batch; null when nothing sold. */
  averageBefore: number | null;
}

export interface StockProductMonth {
  month: string;
  sold: number;
  incoming: number;
  outgoing: number;
  endStock: number | null;
}

export interface StockProductBuyer {
  name: string;
  quantity: number;
  lastMonth: string;
}

/** The block «Склад» of a product at the end of the month. */
export interface StockProduct extends StockProductRef {
  month: string;
  stock: number;
  dollars: number;
  /** Sold per month over the last 12 whole months. */
  average: number;
  /** Stock ÷ average; null without sales. */
  coverMonths: number | null;
  status: StockStatus;
  lastSale: string | null;
  lastBatch: StockBatch | null;
  /** Do not buy before this month; null when buying is fine. */
  buyAfter: string | null;
  nextBatchMax: number | null;
  keepMinimum: number | null;
  /** 24 months, oldest first. */
  months: StockProductMonth[];
  buyers: StockProductBuyer[];
}
