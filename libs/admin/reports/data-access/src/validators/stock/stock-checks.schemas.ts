import { z } from 'zod';

import { pageFields, productRef } from './stock-common.schemas';

const total = z.object({ count: z.number(), quantity: z.number(), dollars: z.number() });

/** `GET stock/discrepancies` (spec admin/reports/003 R-33). */
export const stockDiscrepanciesSchema = z.object({
  from: z.string(),
  to: z.string(),
  more: total,
  less: total,
  peak: z.object({ month: z.string(), count: z.number(), share: z.number() }).nullable(),
  byMonth: z.array(z.object({ month: z.string(), count: z.number() })),
  items: z.array(
    z.object({
      ...productRef,
      outgoing: z.number(),
      sold: z.number(),
      difference: z.number(),
      dollars: z.number(),
      months: z.array(z.object({ month: z.string(), outgoing: z.number(), sold: z.number() })),
    }),
  ),
  ...pageFields,
});

/** `GET stock/code-links`: sales names without a code (R-37). */
export const stockCodeLinksSchema = z.object({
  unmatched: z.number(),
  similar: z.number(),
  linked: z.number(),
  items: z.array(
    z.object({
      name: z.string(),
      months: z.number(),
      lastMonth: z.string().nullable(),
      quantity: z.number(),
      dollars: z.number(),
      suggestions: z.array(
        z.object({ code: z.string(), name: z.string(), similarity: z.number() }),
      ),
    }),
  ),
  ...pageFields,
});

/** `GET stock/codes-without-product` (R-37). */
export const stockCodesWithoutProductSchema = z.object({
  items: z.array(z.object({ ...productRef, firstMonth: z.string(), stock: z.number() })),
  ...pageFields,
});
