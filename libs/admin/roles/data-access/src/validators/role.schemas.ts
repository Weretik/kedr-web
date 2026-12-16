import { z } from 'zod';

/** Runtime shape of one staff role; mappers receive data that passed this schema. */
export const staffRoleSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string(),
  description: z.string(),
  isLocked: z.boolean(),
  userCount: z.number().int().nonnegative(),
  permissions: z.array(z.string()),
  version: z.number().int().nonnegative(),
});

export const staffRoleListSchema = z.array(staffRoleSchema);

const actionSchema = z.enum(['view', 'edit', 'delete']);

/** Runtime shape of the permission catalog of «Ролі та доступ». */
export const permissionCatalogSchema = z.object({
  groups: z.array(
    z.object({
      title: z.string(),
      sections: z.array(
        z.object({ code: z.string(), title: z.string(), actions: z.array(actionSchema) }),
      ),
    }),
  ),
  specials: z.array(z.object({ code: z.string(), title: z.string() })),
});
