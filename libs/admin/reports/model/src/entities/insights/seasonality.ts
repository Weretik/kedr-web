/** «Сезонні | Усі товари» of «Сезонність» (R-22). */
export type SeasonView = 'seasonal' | 'all';
export const seasonViews: readonly SeasonView[] = ['seasonal', 'all'];

/** One product over the calendar year (backend R-20); months are 1–12. */
export interface SeasonalProduct {
  key: string;
  name: string;
  code: string | null;
  /** Twelve indexes, January first: the month's dollars over the year's monthly mean. */
  index: number[];
  peakFrom: number;
  peakTo: number;
  /** The mean index of the two peak months. */
  peakIndex: number;
  /** The month to buy in: the one before the peak. */
  buyBefore: number;
}

export interface Seasonality {
  /** False with fewer than 12 whole months: the lists are empty. */
  enoughData: boolean;
  wholeMonths: number;
  firstMonth: string | null;
  lastMonth: string | null;
  /** Twelve indexes of all products together. */
  overall: number[];
  /** Seasonal products whose peak starts in the next two months. */
  soon: SeasonalProduct[];
  soonTotal: number;
  items: SeasonalProduct[];
  page: number;
  pageSize: number;
  total: number;
}

export interface SeasonalityFilter {
  onlySeasonal: boolean;
  search: string;
  page: number;
  pageSize: number;
}
