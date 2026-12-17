import { salesUploadStatuses } from '@admin/reports/model';
import { z } from 'zod';

/** `GET stock/months`: one stored movement month (KedrStore reports/003 S-5). */
export const stockMonthSchema = z.object({
  month: z.string(),
  periodFrom: z.string(),
  periodTo: z.string(),
  isPartial: z.boolean(),
  rows: z.number(),
  codes: z.number(),
  newCodes: z.number(),
  negativeRows: z.number(),
  negativeExamples: z.array(
    z.object({ code: z.string(), name: z.string(), in: z.number(), out: z.number() }),
  ),
  skippedRows: z.number(),
  in: z.number(),
  out: z.number(),
  end: z.number(),
  discrepancies: z.number(),
  startMismatches: z.number().nullable(),
});

export const stockMonthListSchema = z.array(stockMonthSchema);

/** `stock/uploads`: one movement file of the background queue, statuses as the sales upload (S-2, S-3). */
export const stockUploadSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  size: z.number(),
  status: z.enum(salesUploadStatuses),
  receivedAt: z.string(),
  finishedAt: z.string().nullable(),
  error: z.string().nullable(),
  result: z
    .object({
      months: z.array(
        z.object({
          month: z.string(),
          isPartial: z.boolean(),
          replaced: z.boolean(),
          rows: z.number(),
        }),
      ),
      rows: z.number(),
      codes: z.number(),
      newCodes: z.number(),
      negativeRows: z.number(),
      skippedRows: z.number(),
      skippedExamples: z.array(z.string()),
    })
    .nullable(),
});

export const stockUploadListSchema = z.array(stockUploadSchema);
