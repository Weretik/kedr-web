import { z } from 'zod';

import { amountSchema } from './stock-common.schemas';

const change = z.number().nullable();
const topRow = z.object({ code: z.string(), name: z.string(), value: z.number() });

/** `GET stock/summary` (spec admin/reports/003 R-28). */
export const stockSummarySchema = z.object({
  month: z.string(),
  stock: z.object({
    quantity: z.number(),
    dollars: z.number(),
    change,
    changeSinceJanuary: change,
  }),
  slow: amountSchema.extend({ change, highestOfYear: z.boolean() }),
  lost: amountSchema,
  overbought: amountSchema,
  discrepancies: z.object({ count: z.number(), quantity: z.number() }),
  series: z.array(
    z.object({
      month: z.string(),
      stockDollars: z.number(),
      salesDollars: z.number(),
      slowDollars: z.number(),
    }),
  ),
  days: z.object({ now: z.number().nullable(), before: z.number().nullable() }),
  storeCoverMonths: z.number().nullable(),
  groups: z.array(
    z.object({ group: z.string(), coverMonths: z.number(), stockDollars: z.number() }),
  ),
  actions: z.array(
    z.object({
      kind: z.enum(['stopBuying', 'smallerBatches', 'sellSlow', 'keepMinimum', 'checkData']),
      count: z.number(),
      dollars: z.number().nullable(),
      example: z.string().nullable(),
      months: z.number().nullable(),
      quantity: z.number().nullable(),
    }),
  ),
  top: z.object({
    slow: z.array(topRow),
    overbought: z.array(topRow),
    underbought: z.array(topRow),
    discrepancies: z.array(topRow),
  }),
});

/** `GET stock/turnover` (R-32). */
export const stockTurnoverSchema = z.object({
  month: z.string(),
  store: z.object({
    days: z.number().nullable(),
    stockDollars: z.number(),
    salesPerMonth: z.number(),
  }),
  longGroups: z.object({ count: z.number(), dollars: z.number() }),
  groups: z.array(
    z.object({
      group: z.string(),
      products: z.number(),
      stockDollars: z.number(),
      salesPerMonth: z.number(),
      coverMonths: z.number().nullable(),
      trend: z.array(z.number().nullable()),
    }),
  ),
});
