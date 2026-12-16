import { z } from 'zod';

/** Any role key: the admin makes roles in «Ролі та доступ». */
const staffRoleSchema = z.string().min(1);

/** Runtime shape of a staff account; the mapper receives data that passed this schema. */
export const staffAccountSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  role: staffRoleSchema,
  roleTitle: z.string(),
  isBlocked: z.boolean(),
  avatarUrl: z.string().nullish(),
});

/** Runtime shape of an account that can be given staff access. */
export const staffCandidateSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  isCustomer: z.boolean(),
});

/** Runtime shape of the signed-in person's profile. */
export const staffProfileSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  role: staffRoleSchema,
  roleTitle: z.string(),
  avatarUrl: z.string().nullish(),
});

/** Runtime shape of a role in the «Користувачі» role choice. */
export const staffRoleOptionsSchema = z.array(z.object({ key: z.string(), title: z.string() }));

export const avatarSchema = z.object({ avatarUrl: z.string() });
