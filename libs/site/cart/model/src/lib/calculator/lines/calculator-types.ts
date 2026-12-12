/** Most lines one calculation, one paste and one shared link may hold. */
export const MAX_CALCULATOR_LINES = 100;

/** What is saved and shared: the 1C code (`Артикул`) and the quantity, never a price. */
export interface CalculatorEntry {
  code: number;
  quantity: number;
}

/** Facts of one public product as the catalog shows them, in the page language. */
export interface CalculatorProduct {
  code: number;
  title: string;
  slug: string;
  imageUrl?: string;
  unitPrice: number | null;
  inStock: boolean;
}

/** Result of looking up one code in the public catalog. */
export type CalculatorLookup =
  { state: 'found'; product: CalculatorProduct } | { state: 'missing' } | { state: 'failed' };

export type CalculatorLineStatus =
  'loading' | 'orderable' | 'out-of-stock' | 'no-price' | 'not-public' | 'lookup-failed';

export interface CalculatorLine {
  entry: CalculatorEntry;
  product: CalculatorProduct | null;
  status: CalculatorLineStatus;
  /** Price shown before in this browser when it differs from the current one. */
  previousUnitPrice?: number;
}

export interface CalculatorTotals {
  positions: number;
  orderablePositions: number;
  units: number;
  total: number;
  /** Lines that are known and cannot be ordered now; loading lines are not counted. */
  blockedPositions: number;
}

/** Product purchase mode of the product domain, passed in by the feature. */
export type CalculatorPurchaseMode = 'cart' | 'request-price' | 'request-stock';
