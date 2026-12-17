import type { InsightPeriod } from './sales-period';
import type { DeviationSubject } from '../sales/sales-deviations';

/** Card of «Рік до року»: «Виросли», «Впали», «Нові цього року» or every row. */
export type YearOverYearGroup = 'growth' | 'decline' | 'new' | 'all';

export interface YearOverYearMonth {
  month: string;
  base: number;
  current: number;
}

/** A product or a buyer this period against the same months last year. */
export interface YearOverYearRow {
  key: string;
  name: string;
  code: string | null;
  base: number;
  current: number;
  difference: number;
  /** Null when last year is 0. */
  percent: number | null;
  months: YearOverYearMonth[];
}

export interface YearOverYearSummaryGroup {
  count: number;
  difference: number;
}

/** «Огляд продажів» · «Рік до року» (KedrStore reports/002 R-17). */
export interface YearOverYear {
  period: InsightPeriod;
  subject: DeviationSubject;
  group: YearOverYearGroup;
  turnover: {
    current: number;
    base: number | null;
    difference: number | null;
    percent: number | null;
  };
  summary: Record<Exclude<YearOverYearGroup, 'all'>, YearOverYearSummaryGroup>;
  topGrowth: YearOverYearRow[];
  topDecline: YearOverYearRow[];
  rows: YearOverYearRow[];
  page: number;
  pageSize: number;
  total: number;
}

export interface YearOverYearFilter {
  from: string;
  to: string;
  subject: DeviationSubject;
  group: YearOverYearGroup;
  search: string;
  page: number;
  pageSize: number;
}
