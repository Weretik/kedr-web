import type { ComparisonBase } from './sales-deviations';

/** A figure of the month against «зазвичай» and the same month last year (null when not stored). */
export interface OverviewFigure {
  current: number;
  /** The median of the compared months (owner 2026-12-17); `mean` is their average. */
  usual: number;
  lastYear: number | null;
  mean: number;
}

export interface OverviewMonth {
  month: string;
  turnover: number;
  wholeMonthTurnover: number;
  isWholeMonth: boolean;
}

export interface OverviewDriver {
  key: string;
  name: string;
  code: string | null;
  base: number;
  current: number;
  difference: number;
}

export interface OverviewDrivers {
  base: number;
  current: number;
  growth: OverviewDriver[];
  decline: OverviewDriver[];
}

export interface LostBuyer {
  key: string;
  name: string;
  code: string | null;
  /** Dollars a whole month: the median of the compared months. */
  usual: number;
  monthsBought: string[];
}

export interface NewBuyer {
  key: string;
  name: string;
  code: string | null;
  turnover: number;
}

/** «Огляд» of one month in dollars (backend R-14). */
export interface SalesOverview {
  month: string;
  periodFrom: string;
  periodTo: string;
  isWholeMonth: boolean;
  comparedMonths: string[];
  lastYearMonth: string | null;
  base: ComparisonBase;
  turnover: OverviewFigure;
  buyers: OverviewFigure;
  products: OverviewFigure;
  averageCheck: OverviewFigure;
  /** The median whole month; `meanMonthTurnover` the average one. */
  usualMonthTurnover: number;
  meanMonthTurnover: number;
  months: OverviewMonth[];
  productDrivers: OverviewDrivers;
  buyerDrivers: OverviewDrivers;
  lostBuyers: LostBuyer[];
  lostBuyersTotal: number;
  newBuyers: NewBuyer[];
  newBuyersTotal: number;
}

export interface OverviewFilter {
  month: string;
  base: ComparisonBase;
}
