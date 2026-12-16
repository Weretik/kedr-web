import { salesUploadStatuses } from '@admin/reports/model';
import { z } from 'zod';

/** What a finished upload stored (KedrStore reports/001 R-1, R-2, R-4, R-7). */
const salesUploadResultSchema = z.object({
  months: z.array(
    z.object({
      month: z.string(),
      periodFrom: z.string(),
      periodTo: z.string(),
      replaced: z.boolean(),
      lines: z.number(),
    }),
  ),
  lines: z.number(),
  buyers: z.number(),
  products: z.number(),
  unlinkedProducts: z.number(),
  unlinkedBuyers: z.number(),
  skippedRows: z.number(),
  skippedExamples: z.array(z.string()),
});

/** One file of the background queue (R-13); extra fields of the answer are dropped. */
export const salesUploadSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  size: z.number(),
  source: z.string(),
  status: z.enum(salesUploadStatuses),
  receivedAt: z.string(),
  finishedAt: z.string().nullable(),
  error: z.string().nullable(),
  result: salesUploadResultSchema.nullable(),
});

export const salesUploadListSchema = z.array(salesUploadSchema);
