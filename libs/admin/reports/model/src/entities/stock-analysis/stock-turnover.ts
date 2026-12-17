/** One group of «Оборотність» (spec admin/reports/003 R-32). */
export interface TurnoverGroup {
  group: string;
  products: number;
  stockDollars: number;
  salesPerMonth: number;
  coverMonths: number | null;
  /** Months of cover January to the chosen month. */
  trend: (number | null)[];
}

export interface StockTurnover {
  month: string;
  store: { days: number | null; stockDollars: number; salesPerMonth: number };
  /** Groups with more than three months of stock. */
  longGroups: { count: number; dollars: number };
  groups: TurnoverGroup[];
}
