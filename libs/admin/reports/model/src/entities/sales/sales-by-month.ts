/** Turnover of one currency; amounts of different currencies are never added together. */
export interface CurrencyAmount {
  currency: string;
  amount: number;
}

export interface MonthSales {
  month: string;
  quantity: number;
  turnover: CurrencyAmount[];
}

/** One product of «Продажі по місяцях»: a cell for every month it sold in. */
export interface ProductSalesRow {
  productKey: string;
  productName: string;
  /** Code of the linked admin product, or null while the name is not linked. */
  productCode: string | null;
  months: MonthSales[];
  totalQuantity: number;
  totalTurnover: CurrencyAmount[];
}

export interface SalesByMonth {
  /** Every stored month, oldest first: the table columns. */
  months: string[];
  products: ProductSalesRow[];
  page: number;
  pageSize: number;
  totalProducts: number;
  /** Every product the filters keep, summed by month, for the chart (R-11). */
  monthTotals: MonthSales[];
}

/** The buyer filter lists at most this many names (the API maximum); typing searches the rest. */
export const salesBuyersLimit = 100;

/** A buyer from the stored reports, for the buyer filter. */
export interface SalesBuyer {
  key: string;
  name: string;
}

export interface SalesByMonthFilter {
  product: string;
  /** Key of the chosen buyer; empty for all buyers. */
  buyerKey: string;
  page: number;
  pageSize: number;
}
