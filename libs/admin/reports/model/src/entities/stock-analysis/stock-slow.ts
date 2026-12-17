import type {
  StockAmount,
  StockListFilter,
  StockPage,
  StockProductRef,
} from '../stock-data/stock-filter';
import type { StockBatch } from '../stock-data/stock-product';

/** «Без продажів | Запас більше року» (spec admin/reports/003 R-29). */
export const slowModes = ['noSales', 'overYear'] as const;
export type SlowMode = (typeof slowModes)[number];

/** «Не продавались» 3, 6 or 12 months and more. */
export const slowMinMonths = ['3', '6', '12'] as const;
export type SlowMinMonths = (typeof slowMinMonths)[number];

export interface SlowRow extends StockProductRef {
  stock: number;
  dollars: number;
  lastSale: string | null;
  monthsWithoutSales: number;
  /** Sold per month over the 12 months up to the chosen one. */
  average: number;
  /** The median month of the same 12 months (owner 2026-12-17: next to the average). */
  median: number;
  /** Sold pieces per month, 24 months up to the chosen one, oldest first. */
  sales: number[];
  lastBatch: StockBatch | null;
  /** An incoming in the 12 months up to the chosen one with no sale in them. */
  incomingWithoutSales: boolean;
  coverMonths: number | null;
}

export interface SlowTrendMonth {
  month: string;
  dollars: number;
  count: number;
}

export interface StockSlow extends StockPage<SlowRow> {
  month: string;
  noSales3: StockAmount;
  noSales6: StockAmount;
  noSales12: StockAmount;
  overYear: StockAmount;
  trend: SlowTrendMonth[];
  /** The usual slow money: the average of the trend. */
  usualDollars: number | null;
}

export interface StockSlowFilter extends StockListFilter {
  mode: SlowMode;
  minMonths: SlowMinMonths;
}
