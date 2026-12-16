/** Limits of spec identity/003, R-3; the server checks them again. */
export const roleTitleLength = { min: 2, max: 60 } as const;
export const roleDescriptionMaxLength = 200;

export interface RoleFormErrors {
  title?: string;
  description?: string;
}

export function validateRoleForm(input: { title: string; description: string }): RoleFormErrors {
  const errors: RoleFormErrors = {};
  const title = input.title.trim();
  if (title.length < roleTitleLength.min || title.length > roleTitleLength.max)
    errors.title = `Назва має містити від ${roleTitleLength.min} до ${roleTitleLength.max} символів.`;
  if (input.description.trim().length > roleDescriptionMaxLength)
    errors.description = `Опис — до ${roleDescriptionMaxLength} символів.`;
  return errors;
}

export const hasRoleFormErrors = (errors: RoleFormErrors): boolean =>
  Object.values(errors).some(Boolean);
