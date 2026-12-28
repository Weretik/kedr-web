/** Role key: `Admin`, `SeoAdmin`, `Seo`, `Manager`, or a role made in «Ролі та доступ». */
export type StaffRole = string;

/** A role the admin can give on «Користувачі»; the list comes from «Ролі та доступ». */
export interface StaffRoleOption {
  key: StaffRole;
  title: string;
}

const administratorRoles: readonly StaffRole[] = ['Admin', 'SeoAdmin'];

/** The locked roles «Адміністратор» and «SEO-адмін»; their accounts change their own email and password. */
export const isAdministratorRole = (role: StaffRole): boolean => administratorRoles.includes(role);

export interface StaffAccount {
  id: string;
  email: string;
  fullName: string;
  role: StaffRole;
  roleTitle: string;
  isBlocked: boolean;
  avatarUrl: string | null;
}

export interface CreateStaffAccountInput {
  email: string;
  fullName: string;
  role: StaffRole;
  password: string;
}
