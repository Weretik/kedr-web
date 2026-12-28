import { z } from 'zod';

const file = {
  fileId: z.number().int().min(1),
  fileName: z.string(),
  sizeBytes: z.number().int().nonnegative(),
  url: z.string(),
};

/** Runtime shapes of the model documents API (KedrStore spec catalog/016). */
export const siteModelDocumentsSchema = z.object({
  version: z.number().int().nonnegative(),
  items: z.array(
    z.object({ id: z.number().int().min(1), titleUk: z.string(), titleRu: z.string(), ...file }),
  ),
});

export const siteModelDocumentFileSchema = z.object(file);
