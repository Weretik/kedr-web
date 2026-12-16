const sessionRoles = ['Admin', 'Seo', 'Manager', 'User'] as const;

export type SessionRole = (typeof sessionRoles)[number];

/** The API sends role names as strings; a role this app does not know grants nothing. */
export const toSessionRoles = (roles: readonly string[]): SessionRole[] =>
  roles.filter((role): role is SessionRole => (sessionRoles as readonly string[]).includes(role));

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  roles: readonly SessionRole[];
  avatarUrl: string | null;
}

/** Admin works only for staff; a customer account signed in here sees "no access". */
export const isStaff = (user: SessionUser): boolean =>
  user.roles.includes('Admin') || user.roles.includes('Seo') || user.roles.includes('Manager');

export const canManageUsers = (user: SessionUser): boolean => user.roles.includes('Admin');

/** Catalog addresses, category texts, attributes, and deleted rows: administrators and SEO specialists. */
export const canEditCatalog = (user: SessionUser): boolean =>
  user.roles.includes('Admin') || user.roles.includes('Seo');

/** Price type currencies follow the backend CanManageProducts policy: managers, SEO specialists, and administrators. */
export const canEditPriceTypes = (user: SessionUser): boolean =>
  user.roles.includes('Admin') || user.roles.includes('Seo') || user.roles.includes('Manager');

/** Media files and folders are deleted from the CDN for good, so only administrators may. */
export const canDeleteMedia = (user: SessionUser): boolean => user.roles.includes('Admin');
/** Payment requisites are money: administrators only, as the backend policy RequireAdminRole. */
export const canManageRequisites = (user: SessionUser): boolean => user.roles.includes('Admin');
/** «Фонові задачі» start 1С imports and site jobs: administrators only, as RequireAdminRole. */
export const canManageBackgroundTasks = (user: SessionUser): boolean =>
  user.roles.includes('Admin');
/** «Звіти» show turnover and buyers from 1C: administrators only, as the backend policy RequireAdminRole. */
export const canViewReports = (user: SessionUser): boolean => user.roles.includes('Admin');
