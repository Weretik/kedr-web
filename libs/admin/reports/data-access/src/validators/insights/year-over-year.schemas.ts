import { z } from 'zod';

import { insightNameShape, insightPeriodSchema } from './sales-period.schemas';

const row = z.object({
  ...insightNameShape,
  base: z.number(),
  current: z.number(),
  difference: z.number(),
  percent: z.number().nullable(),
  months: z.array(z.object({ month: z.string(), base: z.number(), current: z.number() })),
});
const group = z.object({ count: z.number(), difference: z.number() });

/** Runtime shape of «Рік до року» (KedrStore reports/002 R-17). */
export const yearOverYearSchema = z.object({
  period: insightPeriodSchema,
  subject: z.enum(['products', 'buyers']),
  group: z.enum(['growth', 'decline', 'new', 'all']),
  turnover: z.object({
    current: z.number(),
    base: z.number().nullable(),
    difference: z.number().nullable(),
    percent: z.number().nullable(),
  }),
  summary: z.object({ growth: group, decline: group, new: group }),
  topGrowth: z.array(row),
  topDecline: z.array(row),
  rows: z.array(row),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});
