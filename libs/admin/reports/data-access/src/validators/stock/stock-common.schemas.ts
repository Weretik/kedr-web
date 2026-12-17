import { z } from 'zod';

/** A movement product: 1C code, name and group (KedrStore reports/003). */
export const productRef = {
  code: z.string(),
  name: z.string(),
  group: z.string().nullable(),
};

/** Products, pieces and dollars of one card. */
export const countSchema = z.object({
  count: z.number(),
  pieces: z.number(),
  dollars: z.number(),
});

/** The page fields of a list paged in SQL. */
export const pageFields = { page: z.number(), pageSize: z.number(), total: z.number() };

/** `GET stock/groups`: a group and its codes. */
export const groupsSchema = z.array(z.object({ group: z.string(), products: z.number() }));
