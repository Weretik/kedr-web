import type { StockAmount } from '../stock-data/stock-filter';

/** A change as a fraction (0.08 = +8 %); null without the month to compare with. */
export type StockChange = number | null;

/** What to decide next month (spec admin/reports/003 R-28): the client words each kind. */
export const summaryActionKinds = [
  'stopBuying',
  'smallerBatches',
  'sellSlow',
  'keepMinimum',
  'checkData',
] as const;
export type SummaryActionKind = (typeof summaryActionKinds)[number];

export interface SummaryAction {
  kind: SummaryActionKind;
  /** Products (or, for `checkData`, disagreeing products). */
  count: number;
  dollars: number | null;
  /** The biggest example: a group or a product name. */
  example: string | null;
  /** Months of stock of the example, or the products without sales for a year (`sellSlow`). */
  months: number | null;
  /** Pieces of the example: batch, monthly need, or unmatched sales names (`checkData`). */
  quantity: number | null;
}

export interface SummarySeriesMonth {
  month: string;
  stockDollars: number;
  salesDollars: number;
  slowDollars: number;
}

export interface SummaryGroup {
  group: string;
  coverMonths: number;
  stockDollars: number;
}

export interface SummaryTopRow {
  code: string;
  name: string;
  /** Dollars (slow), months of stock (overbought), lost pieces (underbought), difference pieces. */
  value: number;
}

/** «Склад: підсумок» at the end of the month. */
export interface StockSummary {
  month: string;
  stock: {
    quantity: number;
    dollars: number;
    change: StockChange;
    changeSinceJanuary: StockChange;
  };
  slow: StockAmount & { change: StockChange; highestOfYear: boolean };
  lost: StockAmount;
  overbought: StockAmount;
  discrepancies: { count: number; quantity: number };
  /** January to the month. */
  series: SummarySeriesMonth[];
  /** Days of stock now and three months ago. */
  days: { now: number | null; before: number | null };
  /** The months of cover of the whole stock. */
  storeCoverMonths: number | null;
  groups: SummaryGroup[];
  actions: SummaryAction[];
  top: {
    slow: SummaryTopRow[];
    overbought: SummaryTopRow[];
    underbought: SummaryTopRow[];
    discrepancies: SummaryTopRow[];
  };
}
