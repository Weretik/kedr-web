import { z } from 'zod';

const code = z.string().nullable();

/** Runtime shape of `GET buyer-suggestions` (backend R-21, `BuyerSuggestionsDto`). */
export const buyerSuggestionsSchema = z.object({
  key: z.string(),
  name: z.string(),
  code,
  months: z.array(z.string()),
  perMonth: z.number(),
  products: z.number(),
  similar: z.number(),
  potentialPerMonth: z.number(),
  suggestions: z.array(
    z.object({
      key: z.string(),
      name: z.string(),
      code,
      takenBy: z.number(),
      similarTotal: z.number(),
      usualPerMonth: z.number(),
    }),
  ),
  suggestionsTotal: z.number(),
  stopped: z.array(
    z.object({
      key: z.string(),
      name: z.string(),
      code,
      lastMonth: z.string(),
      monthsBought: z.number(),
      perMonth: z.number(),
    }),
  ),
});
