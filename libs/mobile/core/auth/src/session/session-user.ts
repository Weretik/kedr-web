/** `Seo` signs in to the admin only; the mobile app stays for administrators and Manager. */
const sessionRoles = ['Admin', 'SeoAdmin', 'Seo', 'Manager', 'User'] as const;

export type SessionRole = (typeof sessionRoles)[number];

/** The API sends role names as strings; a role this app does not know grants nothing. */
export const toSessionRoles = (roles: readonly string[]): SessionRole[] =>
  roles.filter((role): role is SessionRole => (sessionRoles as readonly string[]).includes(role));

export interface SessionUser {
  avatarUrl: string | null;
  id: string;
  email: string;
  fullName: string;
  roles: readonly SessionRole[];
}

/** «Адміністратор» or «SEO-адмін», who has the same rights and also edits the site's SEO. */
export const isAdmin = (user: SessionUser): boolean =>
  user.roles.includes('Admin') || user.roles.includes('SeoAdmin');

/** The mobile app works with the admin API, so only staff can use it. */
export const isStaff = (user: SessionUser): boolean =>
  isAdmin(user) || user.roles.includes('Manager');
