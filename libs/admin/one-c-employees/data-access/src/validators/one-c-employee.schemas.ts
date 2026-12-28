import { z } from 'zod';

/** Runtime shape of the employee list; the mapper receives data that passed it. */
export const oneCEmployeeListSchema = z.object({
  syncedAt: z.string().nullable(),
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string().nullable(),
      phone: z.string().nullable(),
    }),
  ),
});
