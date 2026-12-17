import { summaryActionKinds } from '@admin/reports/model';
import { z } from 'zod';

import { countSchema } from './stock-common.schemas';

const percent = z.number().nullable();
const topRow = z.object({
  code: z.string(),
  name: z.string(),
  value: z.number(),
  dollars: z.number(),
});

/** `GET stock/summary` (KedrStore reports/003 S-20); changes are percents. */
export const stockSummarySchema = z.object({
  month: z.string(),
  windowMonths: z.array(z.string()),
  tiles: z.object({
    stock: z.object({
      dollars: z.number(),
      pieces: z.number(),
      changeFromPrevious: percent,
      changeFromFirst: percent,
    }),
    slow: z.object({
      count: z.number(),
      dollars: z.number(),
      change: percent,
      isWindowHighest: z.boolean(),
    }),
    underbought: countSchema,
    overbought: countSchema,
  }),
  series: z.array(
    z.object({ month: z.string(), stockDollars: z.number(), salesDollars: z.number() }),
  ),
  groups: z.array(
    z.object({
      group: z.string(),
      stockDollars: z.number(),
      monthsOfCover: z.number().nullable(),
    }),
  ),
  storeMonthsOfCover: z.number().nullable(),
  actions: z.array(
    z.object({
      kind: z.enum(summaryActionKinds),
      count: z.number(),
      pieces: z.number().nullable(),
      dollars: z.number().nullable(),
      example: z.string().nullable(),
      month: z.string().nullable(),
      monthsOfCover: z.number().nullable(),
    }),
  ),
  top: z.object({
    slow: z.array(topRow),
    overbought: z.array(topRow),
    underbought: z.array(topRow),
    discrepancies: z.array(topRow),
  }),
});

export const turnoverGroupSchema = z.object({
  group: z.string(),
  products: z.number(),
  stockDollars: z.number(),
  salesPerMonth: z.number(),
  monthsOfCover: z.number().nullable(),
  slowDollars: z.number(),
  trend: z.array(z.number().nullable()),
});

/** `GET stock/turnover` (S-18). */
export const stockTurnoverSchema = z.object({
  month: z.string(),
  windowMonths: z.array(z.string()),
  store: z.object({
    stockDollars: z.number(),
    salesPerMonth: z.number(),
    days: z.number().nullable(),
  }),
  slowGroups: z.object({ count: z.number(), stockDollars: z.number() }),
  slowest: turnoverGroupSchema.nullable(),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
  groups: z.array(turnoverGroupSchema),
});
