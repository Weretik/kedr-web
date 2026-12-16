/** Role key: `Admin`, `Seo`, `Manager`, or a role made in «Ролі та доступ». */
export type StaffRole = string;

/** A role the admin can give on «Користувачі»; the list comes from «Ролі та доступ». */
export interface StaffRoleOption {
  key: StaffRole;
  title: string;
}

/** The locked role with every right; its accounts change their own email and password. */
export const administratorRole: StaffRole = 'Admin';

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
