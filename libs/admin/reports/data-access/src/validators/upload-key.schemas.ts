import { z } from 'zod';

export const uploadKeySchema = z.object({
  active: z.boolean(),
  prefix: z.string().nullable(),
  createdAt: z.string().nullable(),
  lastUsedAt: z.string().nullable(),
});

export const createdUploadKeySchema = z.object({
  key: z.string(),
  prefix: z.string(),
  createdAt: z.string(),
});
