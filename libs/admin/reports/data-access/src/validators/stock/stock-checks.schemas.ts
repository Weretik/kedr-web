import { discrepancyReasons } from '@admin/reports/model';
import { z } from 'zod';

import { countSchema, pageFields, productRef } from './stock-common.schemas';

/** `GET stock/discrepancies` (KedrStore reports/003 S-15); `differences` follow `windowMonths`. */
export const stockDiscrepanciesSchema = z.object({
  month: z.string(),
  windowMonths: z.array(z.string()),
  cards: z.object({
    moreOut: countSchema,
    moreSold: countSchema,
    worstMonth: z.object({ month: z.string(), count: z.number(), share: z.number() }).nullable(),
  }),
  byMonth: z.array(z.object({ month: z.string(), count: z.number() })),
  ...pageFields,
  rows: z.array(
    z.object({
      ...productRef,
      differences: z.array(z.number().nullable()),
      out: z.number(),
      sold: z.number(),
      difference: z.number(),
      dollars: z.number(),
      reason: z.enum(discrepancyReasons),
    }),
  ),
});

/** `GET stock/code-links`: sales names without a code (S-8); a suggestion's score is 0–100. */
export const stockCodeLinksSchema = z.object({
  summary: z.object({
    withoutPair: z.number(),
    strongSuggestions: z.number(),
    resolved: z.number(),
  }),
  ...pageFields,
  rows: z.array(
    z.object({
      name: z.string(),
      months: z.number(),
      lastMonth: z.string().nullable(),
      quantity: z.number(),
      dollars: z.number(),
      suggestions: z.array(z.object({ code: z.string(), name: z.string(), score: z.number() })),
    }),
  ),
});

/** `GET stock/codes-without-product` (S-10). */
export const stockCodesWithoutProductSchema = z.object({
  ...pageFields,
  rows: z.array(z.object({ ...productRef, firstMonth: z.string(), stockNow: z.number() })),
});
