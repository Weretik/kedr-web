/** A staff role of «Ролі та доступ» (spec identity/003): a named set of permission codes. */
export interface StaffRole {
  id: string;
  /** `Admin`, `Seo`, `Manager`, or `role-…` for a role made here; users and claims keep it. */
  key: string;
  title: string;
  description: string;
  /** «Адміністратор»: every permission, cannot be changed or deleted. */
  isLocked: boolean;
  userCount: number;
  /** Closed set: `edit` comes with `view`, `delete` with both. */
  permissions: ReadonlySet<string>;
  /** Row version; a save with an older one answers 409. */
  version: number;
}

/** The fields the admin fills to save a role. */
export interface RoleDraft {
  title: string;
  description: string;
  permissions: ReadonlySet<string>;
}

/** A new role, empty or with the rights of an existing one. */
export interface NewRoleInput {
  title: string;
  description: string;
  copyFromRoleId: string | null;
}
