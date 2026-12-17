import type { StockAmount } from '../stock-data/stock-filter';

/** A change as a fraction (0.08 = +8 %); null without the month to compare with. */
export type StockChange = number | null;

/** What to decide next month (spec admin/reports/003 R-28, KedrStore S-20): the client words each kind. */
export const summaryActionKinds = [
  'slowGroup',
  'overbought',
  'slowOverYear',
  'slowMonths',
  'underbought',
  'discrepancies',
  'namesWithoutCode',
] as const;
export type SummaryActionKind = (typeof summaryActionKinds)[number];

export interface SummaryAction {
  kind: SummaryActionKind;
  /** Products of the kind; for `discrepancies` the products of the worst month, for `namesWithoutCode` the names. */
  count: number;
  pieces: number | null;
  dollars: number | null;
  /** The group (`slowGroup`) or the product or name with the most money. */
  example: string | null;
  /** The worst month of `discrepancies`. */
  month: string | null;
  /** The cover of the `slowGroup`; null when the group does not sell. */
  monthsOfCover: number | null;
}

export interface SummarySeriesMonth {
  month: string;
  stockDollars: number;
  salesDollars: number;
}

export interface SummaryGroup {
  group: string;
  /** Null when the group has stock and no sales. */
  coverMonths: number | null;
  stockDollars: number;
}

export interface SummaryTopRow {
  code: string;
  name: string;
  /** Stock pieces (slow), months of stock (overbought), lost pieces (underbought), difference pieces. */
  value: number;
  dollars: number;
}

/** «Склад: підсумок» at the end of the month over the window of 12 months up to it. */
export interface StockSummary {
  month: string;
  /** The first stored month of the window. */
  from: string;
  stock: {
    quantity: number;
    dollars: number;
    change: StockChange;
    /** Against the first month of the window. */
    changeFromFirst: StockChange;
  };
  slow: { count: number; dollars: number; change: StockChange; highestOfWindow: boolean };
  lost: StockAmount;
  overbought: StockAmount;
  /** The window months, oldest first. */
  series: SummarySeriesMonth[];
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
