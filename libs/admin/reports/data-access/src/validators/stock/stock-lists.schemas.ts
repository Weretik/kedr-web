import { stabilities } from '@admin/reports/model';
import { z } from 'zod';

import { countSchema, pageFields, productRef } from './stock-common.schemas';

/** `GET stock/slow` (KedrStore reports/003 S-12). */
export const stockSlowSchema = z.object({
  month: z.string(),
  cards: z.object({
    noSales3: countSchema,
    noSales6: countSchema,
    noSales12: countSchema,
    overYear: countSchema,
  }),
  trend: z.array(z.object({ month: z.string(), dollars: z.number(), count: z.number() })),
  usualDollars: z.number(),
  ...pageFields,
  rows: z.array(
    z.object({
      ...productRef,
      stock: z.number(),
      dollars: z.number(),
      lastSaleMonth: z.string().nullable(),
      monthsWithoutSales: z.number(),
      averagePerMonth: z.number(),
      medianPerMonth: z.number(),
      monthsOfCover: z.number().nullable(),
      lastIncomingMonth: z.string().nullable(),
      lastIncomingQuantity: z.number().nullable(),
      incomingWithoutSales: z.boolean(),
      sold: z.array(z.number()),
    }),
  ),
});

/** The backend fills only the asked kind's list and sends the other two as null. */
const orEmpty = <T>(rows: T[] | null): T[] => rows ?? [];

/** `GET stock/purchases` (S-11, S-13, S-14): only the asked kind's list is filled. */
export const stockPurchasesSchema = z.object({
  month: z.string(),
  windowMonths: z.array(z.string()),
  cards: z.object({ over: countSchema, under: countSchema, toOrder: countSchema }),
  ...pageFields,
  over: z
    .array(
      z.object({
        ...productRef,
        incomingMonth: z.string(),
        incoming: z.number(),
        averageBefore: z.number(),
        end: z.number(),
        monthsOfCover: z.number(),
        extra: z.number(),
        extraDollars: z.number(),
        nextBatchMax: z.number(),
      }),
    )
    .nullable()
    .transform(orEmpty),
  under: z
    .array(
      z.object({
        ...productRef,
        zeroMonths: z.array(z.string()),
        ends: z.array(z.number().nullable()),
        average: z.number(),
        lost: z.number(),
        lostDollars: z.number(),
        keepMinimum: z.number(),
        median: z.number(),
      }),
    )
    .nullable()
    .transform(orEmpty),
  toOrder: z
    .array(
      z.object({
        ...productRef,
        out: z.array(z.number().nullable()),
        outTotal: z.number(),
        activeMonths: z.number(),
        storedMonths: z.number(),
        dollars: z.number(),
      }),
    )
    .nullable()
    .transform(orEmpty),
});

/** `GET stock/forecast` (S-16, S-17); `targetChange` is a percent. */
export const stockForecastSchema = z.object({
  targetMonth: z.string(),
  baseMonth: z.string(),
  cards: z.object({
    count: z.number(),
    pieces: z.number(),
    dollars: z.number(),
    targetChange: z.number(),
    toOrderLeftOut: z.number(),
    slowLeftOut: z.number(),
  }),
  seasonality: z.object({
    index: z.array(z.number()),
    years: z.array(z.object({ year: z.number(), dollars: z.array(z.number().nullable()) })),
  }),
  ...pageFields,
  rows: z.array(
    z.object({
      ...productRef,
      stockNow: z.number(),
      averagePerMonth: z.number(),
      medianPerMonth: z.number(),
      soldSameMonthLastYear: z.number().nullable(),
      forecast: z.array(z.number()),
      daysOfStock: z.number().nullable(),
      buy: z.number(),
      buyDollars: z.number(),
    }),
  ),
});

const abcClass = z.enum(['A', 'B', 'C']);
const stability = z.enum(stabilities);

/** `GET stock/abc`: the importance × stability matrix (S-19); share is a percent. */
export const stockAbcSchema = z.object({
  month: z.string(),
  seriesMonths: z.array(z.string()),
  matrix: z.array(z.object({ class: abcClass, stability, count: z.number(), share: z.number() })),
  ...pageFields,
  rows: z.array(
    z.object({
      ...productRef,
      class: abcClass,
      stability,
      dollars: z.number(),
      averagePerMonth: z.number(),
      medianPerMonth: z.number(),
      stock: z.number(),
      toOrder: z.boolean(),
      sold: z.array(z.number()),
    }),
  ),
});
