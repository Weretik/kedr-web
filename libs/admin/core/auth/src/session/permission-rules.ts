import { hasPermission } from './session-user';

import type { SessionUser } from './session-user';

/** Catalog addresses, category texts, attributes, and deleted rows: the special action of spec identity/003. */
export const canEditCatalog = (user: SessionUser): boolean =>
  hasPermission(user, 'extra.site-structure');

/**
 * What a page may change: the edit and delete of its first section, the one the backend checks for
 * writes; the other sections only open the page for reading.
 */
export const sectionAccess = (
  user: SessionUser,
  sections: readonly string[],
): { canEdit: boolean; canDelete: boolean } => {
  const [owner] = sections;
  return {
    canEdit: owner !== undefined && hasPermission(user, `${owner}:edit`),
    canDelete: owner !== undefined && hasPermission(user, `${owner}:delete`),
  };
};

/** «Завантажити роздрібні ціни»: the special action plus the edit of «Товари», as the backend checks. */
export const canImportRetailPrices = (user: SessionUser): boolean =>
  hasPermission(user, 'extra.retail-prices') && hasPermission(user, 'catalog.products:edit');

/** «Оновити сайт»: the edit of any «Сайт» section, as the backend checks. */
export const canRefreshSite = (user: SessionUser): boolean =>
  [...user.permissions].some((code) => code.startsWith('site.') && code.endsWith(':edit'));
