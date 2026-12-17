import { z } from 'zod';

/** `GET stock/months`: one stored movement month; checks the brief did not list default to empty. */
export const stockMonthSchema = z.object({
  month: z.string(),
  periodFrom: z.string(),
  periodTo: z.string(),
  isPartial: z.boolean(),
  rows: z.number(),
  codes: z.number(),
  newCodes: z.number(),
  negativeRows: z.number(),
  skippedRows: z.number(),
  incoming: z.number(),
  outgoing: z.number(),
  endStock: z.number(),
  discrepancies: z.number(),
  startMismatches: z.number().default(0),
  negativeExamples: z
    .array(
      z.object({
        code: z.string(),
        name: z.string(),
        incoming: z.number(),
        outgoing: z.number(),
      }),
    )
    .default([]),
});

export const stockMonthListSchema = z.array(stockMonthSchema);

/** `stock/uploads`: one movement file of the background queue, statuses as the sales upload. */
export const stockUploadSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  size: z.number(),
  status: z.enum(['queued', 'processing', 'done', 'failed']),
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
