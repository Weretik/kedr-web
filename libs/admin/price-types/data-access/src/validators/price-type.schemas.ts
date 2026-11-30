import { currencies } from '@admin/shared/money';
import { z } from 'zod';

/** Runtime shape of one price type; mappers receive data that passed this schema. */
export const priceTypeSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  currency: z.enum(currencies),
});

export const priceTypeListSchema = z.array(priceTypeSchema);
