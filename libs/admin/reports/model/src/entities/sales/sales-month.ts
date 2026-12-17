/** One stored month of the 1C report «Покупатель - Товар» (KedrStore spec reports/001). */
export interface SalesMonth {
  /** First day of the month, `YYYY-MM-DD`. */
  month: string;
  periodFrom: string;
  periodTo: string;
  /** False while the month is still running, such as 1–16 December. */
  isWholeMonth: boolean;
  sourceName: string;
  uploadedAt: string;
  lines: number;
  /** Distinct buyers of the month. */
  buyers: number;
  /** Pieces sold, every line. */
  quantity: number;
  /** USD turnover only; hryvnia lines are never added. */
  dollars: number;
  /** Product names without a 1C code, neither in «Рух товарів» nor linked (KedrStore reports/001 R-17). */
  namesWithoutCode: number;
}

/** One month stored by an upload; a month uploaded again replaces the earlier file. */
export interface UploadedSalesMonth {
  month: string;
  periodFrom: string;
  periodTo: string;
  replaced: boolean;
  lines: number;
}

/** What one upload stored: a month per tab of the file, and the names still waiting for a link. */
export interface SalesUploadResult {
  months: UploadedSalesMonth[];
  lines: number;
  buyers: number;
  products: number;
  unlinkedProducts: number;
  unlinkedBuyers: number;
  /** Product rows whose numbers could not be read; the rest of the file is stored. */
  skippedRows: number;
  /** The first skipped rows, «Вкладка «…»: Рядок N: …». */
  skippedExamples: string[];
}
