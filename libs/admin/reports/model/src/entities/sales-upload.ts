import type { SalesUploadResult } from './sales-month';

/** KedrStore reports/001 R-13: the file waits, is being read, is stored, or was refused. */
export const salesUploadStatuses = ['queued', 'processing', 'done', 'failed'] as const;
export type SalesUploadStatus = (typeof salesUploadStatuses)[number];

/** One uploaded report file in the background queue. */
export interface SalesUpload {
  id: string;
  fileName: string;
  /** Bytes of the file. */
  size: number;
  /** `admin` for the page, `key` for the PowerShell script. */
  source: string;
  status: SalesUploadStatus;
  receivedAt: string;
  finishedAt: string | null;
  /** Why the file was refused; set when `failed`. */
  error: string | null;
  /** What was stored; set when `done`. */
  result: SalesUploadResult | null;
}

/** How often the page asks again while a file waits (project rule: polling every 15–20 s). */
export const salesUploadRefreshMs = 15_000;
