import { describe, expect, it } from 'vitest';

import {
  canEditCatalog,
  canImportRetailPrices,
  canRefreshSite,
  sectionAccess,
} from './permission-rules';
import { canView, hasPermission, isAdministrator, isStaff } from './session-user';

import type { SessionUser } from './session-user';

const userWith = (permissions: string[], roles: string[] = ['role-1']): SessionUser => ({
  avatarUrl: null,
  email: 'staff@kedr.ua',
  fullName: 'Staff',
  id: '1',
  permissions: new Set(permissions),
  roleTitle: null,
  roles,
});

describe('session user permissions', () => {
  it('opens a section by its view permission', () => {
    const user = userWith(['catalog.products:view']);

    expect(canView(user, 'catalog.products')).toBe(true);
    expect(canView(user, 'catalog.categories')).toBe(false);
    expect(hasPermission(user, 'catalog.products:edit')).toBe(false);
  });

  it('treats a role without rights and a customer as no staff', () => {
    expect(isStaff(userWith([]))).toBe(false);
    expect(isStaff(userWith(['overview:view']))).toBe(true);
  });

  it('knows the locked administrator roles by their keys', () => {
    expect(isAdministrator(userWith([], ['Admin']))).toBe(true);
    expect(isAdministrator(userWith([], ['SeoAdmin']))).toBe(true);
    expect(isAdministrator(userWith([], ['Seo']))).toBe(false);
  });

  it('keeps the catalog structure behind its special action', () => {
    expect(canEditCatalog(userWith(['extra.site-structure']))).toBe(true);
    expect(canEditCatalog(userWith(['catalog.showcase:edit']))).toBe(false);
  });

  it('gives a page the edit and delete of its own section', () => {
    const user = userWith(['system.roles:view', 'system.roles:edit', 'catalog.media:delete']);

    expect(sectionAccess(user, ['system.roles'])).toEqual({
      canEdit: true,
      canDelete: false,
      canEditSeo: false,
    });
    expect(sectionAccess(user, ['catalog.media'])).toEqual({
      canEdit: false,
      canDelete: true,
      canEditSeo: false,
    });
    expect(sectionAccess(user, ['catalog.products'])).toEqual({
      canEdit: false,
      canDelete: false,
      canEditSeo: false,
    });
  });

  it('takes the actions of the first section when one page serves several', () => {
    const user = userWith(['sales.orders:view', 'sales.history:edit']);

    expect(sectionAccess(user, ['sales.orders', 'sales.history'])).toEqual({
      canEdit: false,
      canDelete: false,
      canEditSeo: false,
    });
  });

  it('opens SEO editing only with its own right on top of the section edit', () => {
    const edit = 'site.articles:edit';

    expect(sectionAccess(userWith([edit]), ['site.articles']).canEditSeo).toBe(false);
    expect(sectionAccess(userWith(['extra.seo']), ['site.articles']).canEditSeo).toBe(false);
    expect(sectionAccess(userWith([edit, 'extra.seo']), ['site.articles']).canEditSeo).toBe(true);
  });

  it('loads retail prices only with the special action and the edit of products', () => {
    expect(canImportRetailPrices(userWith(['extra.retail-prices', 'catalog.products:edit']))).toBe(
      true,
    );
    expect(canImportRetailPrices(userWith(['extra.retail-prices']))).toBe(false);
    expect(canImportRetailPrices(userWith(['catalog.products:edit']))).toBe(false);
  });

  it('refreshes the site with the edit of any site section', () => {
    expect(canRefreshSite(userWith(['site.gallery:edit']))).toBe(true);
    expect(canRefreshSite(userWith(['site.gallery:view', 'catalog.products:edit']))).toBe(false);
  });
});
