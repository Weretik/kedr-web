import { z } from 'zod';

const code = z.string().nullable();
const abcClass = z.enum(['A', 'B', 'C']);

/** Runtime shape of `GET abc` (backend R-19, `AbcDto`). */
export const salesAbcSchema = z.object({
  from: z.string(),
  to: z.string(),
  subject: z.enum(['products', 'buyers']),
  hasLastYear: z.boolean(),
  turnover: z.number(),
  lastYearTurnover: z.number().nullable(),
  classes: z.array(
    z.object({ class: abcClass, count: z.number(), turnover: z.number(), share: z.number() }),
  ),
  pareto: z.array(z.object({ rank: z.number(), cumulativeShare: z.number() })),
  concentration: z
    .object({
      top10Share: z.number(),
      next40Share: z.number(),
      restShare: z.number(),
      restCount: z.number(),
      lastYearTop10Share: z.number().nullable(),
      topBuyers: z.array(
        z.object({
          key: z.string(),
          name: z.string(),
          code,
          turnover: z.number(),
          share: z.number(),
        }),
      ),
    })
    .nullable(),
  items: z.array(
    z.object({
      rank: z.number(),
      key: z.string(),
      name: z.string(),
      code,
      class: abcClass,
      turnover: z.number(),
      share: z.number(),
      cumulativeShare: z.number(),
      lastYearClass: abcClass.nullable(),
    }),
  ),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});
