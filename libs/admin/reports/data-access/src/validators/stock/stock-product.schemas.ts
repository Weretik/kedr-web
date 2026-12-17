import { z } from 'zod';

import { productRef } from './stock-common.schemas';

/** `GET stock/products/{code}`: the block «Склад» (KedrStore reports/003 S-21). */
export const stockProductSchema = z.object({
  ...productRef,
  month: z.string(),
  stock: z.number(),
  dollars: z.number(),
  averagePerMonth: z.number(),
  medianPerMonth: z.number(),
  monthsOfCover: z.number().nullable(),
  lastSaleMonth: z.string().nullable(),
  monthsWithoutSales: z.number(),
  lastIncomingMonth: z.string().nullable(),
  lastIncomingQuantity: z.number().nullable(),
  status: z.enum(['toOrder', 'slow', 'overYear', 'overbought', 'underbought', 'normal']),
  recommendation: z.object({
    kind: z.enum(['doNotBuy', 'keepMinimum', 'sellOff', 'offer', 'none']),
    until: z.string().nullable(),
    quantity: z.number().nullable(),
  }),
  months: z.array(
    z.object({
      month: z.string(),
      sold: z.number(),
      in: z.number().nullable(),
      out: z.number().nullable(),
      end: z.number().nullable(),
    }),
  ),
  buyers: z.array(z.object({ name: z.string(), quantity: z.number(), lastMonth: z.string() })),
});
