import { z } from 'zod';

import { batchSchema, productRef } from './stock-common.schemas';

/** `GET stock/products/{code}`: the block «Склад» (spec admin/reports/003 R-34). */
export const stockProductSchema = z.object({
  ...productRef,
  month: z.string(),
  stock: z.number(),
  dollars: z.number(),
  average: z.number(),
  coverMonths: z.number().nullable(),
  status: z.enum(['noSales', 'overYear', 'overbought', 'underbought', 'toOrder', 'ok']),
  lastSale: z.string().nullable(),
  lastBatch: batchSchema.nullable(),
  buyAfter: z.string().nullable(),
  nextBatchMax: z.number().nullable(),
  keepMinimum: z.number().nullable(),
  months: z.array(
    z.object({
      month: z.string(),
      sold: z.number(),
      incoming: z.number(),
      outgoing: z.number(),
      endStock: z.number().nullable(),
    }),
  ),
  buyers: z.array(z.object({ name: z.string(), quantity: z.number(), lastMonth: z.string() })),
});
