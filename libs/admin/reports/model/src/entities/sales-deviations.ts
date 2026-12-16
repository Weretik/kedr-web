import type { CurrencyAmount } from './sales-by-month';

/** Compare pieces or money. */
export type DeviationMeasure = 'quantity' | 'turnover';

export const deviationMeasures: readonly DeviationMeasure[] = ['quantity', 'turnover'];

export const defaultDeviationThreshold = 30;
export const minDeviationThreshold = 5;
export const maxDeviationThreshold = 300;

/** One product summed over buyers: what it usually sells and what it sold this month. */
export interface DeviationRow {
  productKey: string;
  productName: string;
  productCode: string | null;
  /** Set for turnover, which is compared within one currency. */
  currency: string | null;
  usual: number;
  current: number;
  difference: number;
  /** Null when there is no usual amount to compare with. */
  differencePercent: number | null;
  monthsSold: number;
}

export interface SalesDeviations {
  month: string;
  periodFrom: string;
  periodTo: string;
  isWholeMonth: boolean;
  /** Earlier months the usual amount is the average of. */
  comparedMonths: string[];
  threshold: number;
  measure: DeviationMeasure;
  sagging: DeviationRow[];
  overNorm: DeviationRow[];
  rare: DeviationRow[];
  /** All rare products; `rare` may hold only the first of them. */
  rareTotal: number;
}

export interface DeviationsFilter {
  month: string;
  threshold: number;
  measure: DeviationMeasure;
}

export type { CurrencyAmount };
