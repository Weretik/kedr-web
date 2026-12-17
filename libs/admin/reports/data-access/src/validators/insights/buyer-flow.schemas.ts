import { z } from 'zod';

import { insightNameShape, insightPeriodSchema } from './sales-period.schemas';

const group = z.object({ count: z.number(), turnover: z.number(), share: z.number().nullable() });

/** Runtime shape of «Нові й втрачені» (KedrStore reports/002 R-18). */
export const buyerFlowSchema = z.object({
  period: insightPeriodSchema,
  lostAfter: z.number(),
  group: z.enum(['new', 'returned', 'lost', 'regular']),
  periodTurnover: z.number(),
  summary: z.object({ new: group, returned: group, lost: group, regular: group }),
  months: z.array(z.object({ month: z.string(), new: z.number(), lost: z.number() })),
  rows: z.array(
    z.object({
      ...insightNameShape,
      firstMonth: z.string(),
      lastMonth: z.string(),
      lostMonth: z.string().nullable(),
      turnover: z.number(),
      monthsBought: z.number(),
      topProduct: z.string().nullable(),
    }),
  ),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});
