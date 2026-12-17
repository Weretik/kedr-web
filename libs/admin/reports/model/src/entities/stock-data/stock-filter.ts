/**
 * The month of a «Склад» page (spec admin/reports/003 R-26): every figure is «на кінець» this whole
 * month; `YYYY-MM-01`.
 */
export interface StockMonthFilter {
  month: string;
}

/** The list filters of a «Склад» page: a group, the search, the page from 1 and its size. */
export interface StockListFilter extends StockMonthFilter {
  /** An empty group means «Усі групи». */
  group: string;
  search: string;
  page: number;
  pageSize: number;
}

/** One page of rows the backend paged in SQL. */
export interface StockPage<Row> {
  items: Row[];
  page: number;
  pageSize: number;
  total: number;
}

/** A product of the movement report: its 1C code (= admin `ProductId`), name and group. */
export interface StockProductRef {
  code: string;
  name: string;
  /** The last group header above the row in the 1C report, «KEDR Циліндри серії GWK». */
  group: string | null;
}

/** A quantity and its money at the sale price (owner rule: dollars only). */
export interface StockAmount {
  count: number;
  quantity: number;
  dollars: number;
}
