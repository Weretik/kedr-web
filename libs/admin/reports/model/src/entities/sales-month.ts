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
}

/** What one upload stored; a month uploaded again replaces the earlier file. */
export interface SalesUploadResult {
  month: string;
  periodFrom: string;
  periodTo: string;
  replaced: boolean;
  lines: number;
  buyers: number;
  products: number;
  unlinkedProducts: number;
  unlinkedBuyers: number;
}
