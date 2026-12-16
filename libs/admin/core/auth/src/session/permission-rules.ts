import { hasPermission } from './session-user';

import type { SessionUser } from './session-user';

/** Catalog addresses, category texts, attributes, and deleted rows: the special action of spec identity/003. */
export const canEditCatalog = (user: SessionUser): boolean =>
  hasPermission(user, 'extra.site-structure');

export const canEditPriceTypes = (user: SessionUser): boolean =>
  hasPermission(user, 'catalog.price-types:edit');

/** Media files and folders are deleted from the CDN for good. */
export const canDeleteMedia = (user: SessionUser): boolean =>
  hasPermission(user, 'catalog.media:delete');

export const canEditRoles = (user: SessionUser): boolean =>
  hasPermission(user, 'system.roles:edit');

export const canDeleteRoles = (user: SessionUser): boolean =>
  hasPermission(user, 'system.roles:delete');
