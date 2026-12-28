import { z } from 'zod';

/** Runtime shapes of the warehouse responses; mappers receive data that passed them. */
export const warehouseListSchema = z.object({
  syncedAt: z.string().nullable(),
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string().nullable(),
      productCount: z.number().int().nonnegative(),
    }),
  ),
});

export const productWarehouseStocksSchema = z.object({
  syncedAt: z.string().nullable(),
  items: z.array(
    z.object({
      productId: z.number().int(),
      warehouses: z.array(
        z.object({ warehouseId: z.string(), warehouseName: z.string(), quantity: z.number() }),
      ),
    }),
  ),
});
