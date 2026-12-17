import { z } from 'zod';

/** The period every insight answers with (KedrStore reports/002 I-1, I-2). */
export const insightPeriodSchema = z.object({
  from: z.string(),
  to: z.string(),
  baseFrom: z.string(),
  baseTo: z.string(),
  hasLastYear: z.boolean(),
  runningUntil: z.string().nullable(),
});

/** Name and code of a product or buyer row (I-3). */
export const insightNameShape = { key: z.string(), name: z.string(), code: z.string().nullable() };
