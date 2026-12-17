import { z } from 'zod';

const code = z.string().nullable();
const figure = z.object({
  current: z.number(),
  usual: z.number(),
  lastYear: z.number().nullable(),
  mean: z.number(),
});
const driver = z.object({
  key: z.string(),
  name: z.string(),
  code,
  base: z.number(),
  current: z.number(),
  difference: z.number(),
});
const drivers = z.object({
  base: z.number(),
  current: z.number(),
  growth: z.array(driver),
  decline: z.array(driver),
});

/** Runtime shape of «Огляд» (backend R-14). */
export const salesOverviewSchema = z.object({
  month: z.string(),
  periodFrom: z.string(),
  periodTo: z.string(),
  isWholeMonth: z.boolean(),
  comparedMonths: z.array(z.string()),
  lastYearMonth: z.string().nullable(),
  base: z.enum(['usual', 'lastYear']),
  turnover: figure,
  buyers: figure,
  products: figure,
  averageCheck: figure,
  usualMonthTurnover: z.number(),
  meanMonthTurnover: z.number(),
  months: z.array(
    z.object({
      month: z.string(),
      turnover: z.number(),
      wholeMonthTurnover: z.number(),
      isWholeMonth: z.boolean(),
    }),
  ),
  productDrivers: drivers,
  buyerDrivers: drivers,
  lostBuyers: z.array(
    z.object({
      key: z.string(),
      name: z.string(),
      code,
      usual: z.number(),
      monthsBought: z.array(z.string()),
    }),
  ),
  lostBuyersTotal: z.number(),
  newBuyers: z.array(z.object({ key: z.string(), name: z.string(), code, turnover: z.number() })),
  newBuyersTotal: z.number(),
});
