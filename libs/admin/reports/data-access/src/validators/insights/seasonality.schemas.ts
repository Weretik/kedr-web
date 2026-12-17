import { z } from 'zod';

const twelve = z.array(z.number()).length(12);
const product = z.object({
  key: z.string(),
  name: z.string(),
  code: z.string().nullable(),
  index: twelve,
  peakFrom: z.number().int().min(1).max(12),
  peakTo: z.number().int().min(1).max(12),
  peakIndex: z.number(),
  buyBefore: z.number().int().min(1).max(12),
});

/** Runtime shape of `GET seasonality` (backend R-20, `SeasonalityDto`). */
export const seasonalitySchema = z.object({
  enoughData: z.boolean(),
  wholeMonths: z.number(),
  firstMonth: z.string().nullable(),
  lastMonth: z.string().nullable(),
  // Twelve indexes, or none while there is not enough data.
  overall: z.array(z.number()),
  soon: z.array(product),
  soonTotal: z.number(),
  items: z.array(product),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});
