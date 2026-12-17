import type {
  StockAmount,
  StockListFilter,
  StockPage,
  StockProductRef,
} from '../stock-data/stock-filter';

/** «Перекупили | Не докупили | Під замовлення» (spec admin/reports/003 R-30). */
export const purchaseKinds = ['over', 'under', 'toOrder'] as const;
export type PurchaseKind = (typeof purchaseKinds)[number];

export interface OverboughtRow extends StockProductRef {
  /** The incoming month. */
  month: string;
  incoming: number;
  averageBefore: number;
  endStock: number;
  coverMonths: number | null;
  extraQuantity: number;
  extraDollars: number;
  nextBatchMax: number;
}

export interface UnderboughtRow extends StockProductRef {
  zeroMonths: string[];
  /** End stock of every window month; null without a row. */
  endStocks: (number | null)[];
  average: number;
  /** The median month of the same 12 months (owner 2026-12-17: next to the average). */
  median: number;
  lostQuantity: number;
  lostDollars: number;
  keepMinimum: number;
}

export interface ToOrderRow extends StockProductRef {
  /** Outgoing of every window month; 0 without a row. */
  outgoing: number[];
  outgoingTotal: number;
  activeMonths: number;
  /** The stored months of the window. */
  storedMonths: number;
  dollars: number;
}

interface PurchasesBase {
  month: string;
  /** The first stored month of the window of 12 months up to `month`. */
  from: string;
  /** The stored months of that window, oldest first: the points of the stock line. */
  windowMonths: string[];
  over: StockAmount;
  under: StockAmount;
  toOrder: StockAmount;
}

export type StockPurchases = PurchasesBase &
  (
    | ({ kind: 'over' } & StockPage<OverboughtRow>)
    | ({ kind: 'under' } & StockPage<UnderboughtRow>)
    | ({ kind: 'toOrder' } & StockPage<ToOrderRow>)
  );

export interface StockPurchasesFilter extends StockListFilter {
  kind: PurchaseKind;
}
