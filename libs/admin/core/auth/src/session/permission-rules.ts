import { hasPermission } from './session-user';

import type { SessionUser } from './session-user';

/** Site names, category placement, attributes, and deleted rows: the special action of spec identity/003. */
export const canEditCatalog = (user: SessionUser): boolean =>
  hasPermission(user, 'extra.site-structure');

/**
 * What a page may change: the edit and delete of its first section, the one the backend checks for
 * writes; the other sections only open the page for reading. SEO texts and addresses inside the page
 * also take `extra.seo`, which only «SEO-адмін» holds.
 */
export const sectionAccess = (
  user: SessionUser,
  sections: readonly string[],
): { canEdit: boolean; canDelete: boolean; canEditSeo: boolean } => {
  const [owner] = sections;
  const canEdit = owner !== undefined && hasPermission(user, `${owner}:edit`);
  return {
    canEdit,
    canEditSeo: canEdit && hasPermission(user, 'extra.seo'),
    canDelete: owner !== undefined && hasPermission(user, `${owner}:delete`),
  };
};

/** «Завантажити роздрібні ціни»: the special action plus the edit of «Товари», as the backend checks. */
export const canImportRetailPrices = (user: SessionUser): boolean =>
  hasPermission(user, 'extra.retail-prices') && hasPermission(user, 'catalog.products:edit');

/** «Оновити сайт»: the edit of any «Сайт» section, as the backend checks. */
export const canRefreshSite = (user: SessionUser): boolean =>
  [...user.permissions].some((code) => code.startsWith('site.') && code.endsWith(':edit'));
