export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  /** Role keys from the API: `Admin`, `SeoAdmin`, `Seo`, `Manager`, or a role made in «Ролі та доступ». */
  roles: readonly string[];
  /** Permission codes of the user's roles (spec identity/003): `<section>:<action>` or `extra.<name>`. */
  permissions: ReadonlySet<string>;
  /** Title of the strongest staff role from «Ролі та доступ»; null without a staff role. */
  roleTitle: string | null;
  avatarUrl: string | null;
}

/** The API checks every request; the admin hides what the codes do not open. */
export const hasPermission = (user: SessionUser, code: string): boolean =>
  user.permissions.has(code);

/** Whether a section's page opens: its `view` permission. */
export const canView = (user: SessionUser, section: string): boolean =>
  hasPermission(user, `${section}:view`);

/**
 * Admin works for a staff role that opens at least one section; a customer account or a role without
 * rights sees "no access".
 */
export const isStaff = (user: SessionUser): boolean => user.permissions.size > 0;

const administratorRoles: readonly string[] = ['Admin', 'SeoAdmin'];

/** The locked roles «Адміністратор» and «SEO-адмін»: own email and password, other administrators' accounts. */
export const isAdministrator = (user: SessionUser): boolean =>
  user.roles.some((role) => administratorRoles.includes(role));
