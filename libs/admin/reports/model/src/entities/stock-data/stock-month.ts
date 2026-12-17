/** A row of a month whose incoming or outgoing is negative: a return or a corrected document. */
export interface StockNegativeRow {
  code: string;
  name: string;
  incoming: number;
  outgoing: number;
}

/** One stored month of «Рух товарів» (spec admin/reports/003 R-36). */
export interface StockMonth {
  /** First day, `YYYY-MM-01`. */
  month: string;
  periodFrom: string;
  periodTo: string;
  /** The running month, such as 1–17 December. */
  isPartial: boolean;
  rows: number;
  codes: number;
  newCodes: number;
  negativeRows: number;
  skippedRows: number;
  incoming: number;
  outgoing: number;
  endStock: number;
  discrepancies: number;
  /** Codes whose start is not the end of the month before; null without the month before. */
  startMismatches: number | null;
  negativeExamples: StockNegativeRow[];
}

/** One month an upload stored; a month uploaded again replaces the earlier one. */
export interface UploadedStockMonth {
  month: string;
  isPartial: boolean;
  replaced: boolean;
  rows: number;
}

/** What a finished movement upload stored. */
export interface StockUploadResult {
  months: UploadedStockMonth[];
  rows: number;
  codes: number;
  newCodes: number;
  negativeRows: number;
  skippedRows: number;
  /** The first skipped rows with their reason. */
  skippedExamples: string[];
}

/** One uploaded movement file in the background queue (statuses as the sales upload). */
export interface StockUpload {
  id: string;
  fileName: string;
  size: number;
  status: 'queued' | 'processing' | 'done' | 'failed';
  receivedAt: string;
  finishedAt: string | null;
  error: string | null;
  result: StockUploadResult | null;
}

/** «Продажі | Рух товарів» of «Завантаження даних» (R-36). */
export const uploadDataKinds = ['sales', 'movement'] as const;
export type UploadDataKind = (typeof uploadDataKinds)[number];
