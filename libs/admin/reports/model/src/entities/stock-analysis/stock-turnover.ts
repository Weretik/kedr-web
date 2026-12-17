import type { StockPage } from '../stock-data/stock-filter';

/** One group of «Оборотність» (spec admin/reports/003 R-32). */
export interface TurnoverGroup {
  group: string;
  products: number;
  stockDollars: number;
  salesPerMonth: number;
  /** Null when the group has stock and no sales. */
  coverMonths: number | null;
  /** Stock money of its products without a sale for 3+ months. */
  slowDollars: number;
  /** Months of cover of every window month. */
  trend: (number | null)[];
}

/** Groups by cover, longest first, paged by the backend. */
export interface StockTurnover extends Omit<StockPage<TurnoverGroup>, 'items'> {
  month: string;
  /** The first stored month of the window of 12 months up to `month`. */
  from: string;
  store: { days: number | null; stockDollars: number; salesPerMonth: number };
  /** Groups with more than three months of stock. */
  longGroups: { count: number; dollars: number };
  /** The group with the longest cover among the selling ones. */
  slowest: TurnoverGroup | null;
  groups: TurnoverGroup[];
}
