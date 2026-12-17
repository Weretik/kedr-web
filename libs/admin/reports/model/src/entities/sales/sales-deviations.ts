/** Compare pieces or money (dollars only, owner 2026-12-16). */
export type DeviationMeasure = 'quantity' | 'turnover';

/** Each product over all buyers, or each buyer over all products (backend R-15). */
export type DeviationSubject = 'products' | 'buyers';

/** «Зазвичай» is the other stored months, or the same month a year earlier (backend R-15). */
export type ComparisonBase = 'usual' | 'lastYear';

/** The three tabs of «Провисання та понаднорма». */
export type DeviationKind = 'sagging' | 'overNorm' | 'rare';

export const deviationMeasures: readonly DeviationMeasure[] = ['quantity', 'turnover'];
export const deviationKinds: readonly DeviationKind[] = ['sagging', 'overNorm', 'rare'];

export const defaultDeviationThreshold = 30;
export const minDeviationThreshold = 5;
export const maxDeviationThreshold = 300;

/** One product (or buyer) summed over the other side: what it usually sells and what it sold this month. */
export interface DeviationRow {
  key: string;
  name: string;
  code: string | null;
  /** «USD» for turnover; null for quantity. */
  currency: string | null;
  usual: number;
  current: number;
  difference: number;
  /** Null when there is no usual amount to compare with. */
  differencePercent: number | null;
  monthsSold: number;
  /** Products only: the stock started or ended the month at zero, so it sold less for lack of goods. */
  stockOut: boolean;
  /** «Зазвичай» (`usual`) is the median of the compared months; this is their average (owner 2026-12-17). */
  mean: number;
}

export interface SalesDeviations {
  month: string;
  periodFrom: string;
  periodTo: string;
  isWholeMonth: boolean;
  /** The months the usual amount is the average of (one month for last year). */
  comparedMonths: string[];
  threshold: number;
  measure: DeviationMeasure;
  subject: DeviationSubject;
  base: ComparisonBase;
  sagging: DeviationRow[];
  overNorm: DeviationRow[];
  rare: DeviationRow[];
  /** All rare rows; `rare` may hold only the first of them. */
  rareTotal: number;
}

export interface DeviationsFilter {
  month: string;
  threshold: number;
  measure: DeviationMeasure;
  subject: DeviationSubject;
  base: ComparisonBase;
}

/** One stored month of one product or buyer (the bars of «Графік»). */
export interface DeviationItemMonth {
  month: string;
  amount: number;
  wholeMonthAmount: number;
  isWholeMonth: boolean;
}

/** A buyer of the product (or a product of the buyer) and how much it changed this month. */
export interface DeviationItemPart {
  key: string;
  name: string;
  usual: number;
  current: number;
  difference: number;
}

/** The panel «Графік» of one row (backend R-16). */
export interface DeviationItem {
  key: string;
  name: string;
  code: string | null;
  subject: DeviationSubject;
  measure: DeviationMeasure;
  base: ComparisonBase;
  month: string;
  isWholeMonth: boolean;
  usual: number;
  current: number;
  difference: number;
  differencePercent: number | null;
  usualWholeMonth: number;
  /** The average next to the median «зазвичай», for this period and for a whole month. */
  mean: number;
  meanWholeMonth: number;
  months: DeviationItemMonth[];
  parts: DeviationItemPart[];
  othersCount: number;
  othersDifference: number;
}

export interface DeviationItemFilter extends Omit<DeviationsFilter, 'threshold'> {
  key: string;
}
