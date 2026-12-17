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
  /** End stock January to the chosen month. */
  endStocks: (number | null)[];
  average: number;
  lostQuantity: number;
  lostDollars: number;
  keepMinimum: number;
}

export interface ToOrderRow extends StockProductRef {
  /** Outgoing January to the chosen month. */
  outgoing: number[];
  outgoingTotal: number;
  activeMonths: number;
  dollars: number;
}

interface PurchasesBase {
  month: string;
  from: string;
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
