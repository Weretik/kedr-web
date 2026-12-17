import { z } from 'zod';

import { amountSchema, batchSchema, pageFields, productRef } from './stock-common.schemas';

/** `GET stock/slow` (spec admin/reports/003 R-29). */
export const stockSlowSchema = z.object({
  month: z.string(),
  noSales3: amountSchema,
  noSales6: amountSchema,
  noSales12: amountSchema,
  overYear: amountSchema,
  trend: z.array(z.object({ month: z.string(), dollars: z.number(), count: z.number() })),
  usualDollars: z.number().nullable(),
  items: z.array(
    z.object({
      ...productRef,
      stock: z.number(),
      dollars: z.number(),
      lastSale: z.string().nullable(),
      monthsWithoutSales: z.number(),
      sales: z.array(z.number()),
      lastBatch: batchSchema.nullable(),
      coverMonths: z.number().nullable(),
    }),
  ),
  ...pageFields,
});

const purchasesBase = {
  month: z.string(),
  from: z.string(),
  over: amountSchema,
  under: amountSchema,
  toOrder: amountSchema,
  ...pageFields,
};

/** `GET stock/purchases` (R-30): the rows of the asked kind. */
export const stockPurchasesSchema = z.discriminatedUnion('kind', [
  z.object({
    ...purchasesBase,
    kind: z.literal('over'),
    items: z.array(
      z.object({
        ...productRef,
        month: z.string(),
        incoming: z.number(),
        averageBefore: z.number(),
        endStock: z.number(),
        coverMonths: z.number().nullable(),
        extraQuantity: z.number(),
        extraDollars: z.number(),
        nextBatchMax: z.number(),
      }),
    ),
  }),
  z.object({
    ...purchasesBase,
    kind: z.literal('under'),
    items: z.array(
      z.object({
        ...productRef,
        zeroMonths: z.array(z.string()),
        endStocks: z.array(z.number().nullable()),
        average: z.number(),
        lostQuantity: z.number(),
        lostDollars: z.number(),
        keepMinimum: z.number(),
      }),
    ),
  }),
  z.object({
    ...purchasesBase,
    kind: z.literal('toOrder'),
    items: z.array(
      z.object({
        ...productRef,
        outgoing: z.array(z.number()),
        outgoingTotal: z.number(),
        activeMonths: z.number(),
        dollars: z.number(),
      }),
    ),
  }),
]);

/** `GET stock/forecast` (R-31). */
export const stockForecastSchema = z.object({
  month: z.string(),
  basedFrom: z.string(),
  basedTo: z.string(),
  buy: z.object({ count: z.number(), quantity: z.number(), dollars: z.number() }),
  seasonIndex: z.number(),
  nextIndexes: z.array(z.number()),
  skipped: z.object({ toOrder: z.number(), slow: z.number() }),
  season: z.array(z.number()),
  sales: z.array(z.object({ month: z.string(), dollars: z.number(), isPartial: z.boolean() })),
  items: z.array(
    z.object({
      ...productRef,
      stock: z.number(),
      average: z.number(),
      sameMonthLastYear: z.number().nullable(),
      forecast: z.array(z.number()),
      daysOfStock: z.number().nullable(),
      buy: z.number(),
      dollars: z.number(),
    }),
  ),
  ...pageFields,
});

const abcClass = z.enum(['A', 'B', 'C']);
const stability = z.enum(['even', 'jumpy', 'rare']);

/** `GET stock/abc`: the importance × stability matrix (R-35). */
export const stockAbcSchema = z.object({
  from: z.string(),
  to: z.string(),
  cells: z.array(z.object({ class: abcClass, stability, count: z.number(), share: z.number() })),
  items: z.array(
    z.object({
      ...productRef,
      class: abcClass,
      stability,
      turnover: z.number(),
      average: z.number(),
      sales: z.array(z.number()),
      stock: z.number(),
      toOrder: z.boolean(),
    }),
  ),
  ...pageFields,
});
