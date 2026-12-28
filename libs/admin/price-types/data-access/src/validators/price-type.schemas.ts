import { currencies } from '@admin/shared/money';
import { z } from 'zod';

/** Runtime shape of one price type; mappers receive data that passed this schema. */
export const priceTypeSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  currency: z.enum(currencies),
});

export const priceTypeListSchema = z.array(priceTypeSchema);

/** Every price of one product, each in its own currency. */
export const productPriceListSchema = z.array(
  z.object({
    priceTypeId: z.number().int().positive(),
    priceTypeName: z.string(),
    amount: z.number(),
    currency: z.enum(currencies),
    isSitePrice: z.boolean(),
  }),
);
