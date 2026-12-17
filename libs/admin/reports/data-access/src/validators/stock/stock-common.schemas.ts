import { z } from 'zod';

/** A movement product: 1C code, name and group (KedrStore reports/003). */
export const productRef = {
  code: z.string(),
  name: z.string(),
  group: z.string().nullable(),
};

/** Products, pieces and dollars of one card. */
export const amountSchema = z.object({
  count: z.number(),
  quantity: z.number(),
  dollars: z.number(),
});

/** The page fields of a list paged in SQL. */
export const pageFields = { page: z.number(), pageSize: z.number(), total: z.number() };

/** A last incoming batch. */
export const batchSchema = z.object({
  month: z.string(),
  quantity: z.number(),
  averageBefore: z.number().nullable(),
});

export const groupsSchema = z.array(z.string());
