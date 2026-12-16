import { describe, expect, it } from 'vitest';

import {
  canDeleteMedia,
  canEditCatalog,
  canEditPriceTypes,
  canDeleteRoles,
  canEditRoles,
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

  it('knows the locked administrator role by its key', () => {
    expect(isAdministrator(userWith([], ['Admin']))).toBe(true);
    expect(isAdministrator(userWith([], ['Seo']))).toBe(false);
  });

  it('maps the old role rules to permission codes', () => {
    const user = userWith([
      'system.users:view',
      'extra.site-structure',
      'catalog.price-types:edit',
      'system.roles:edit',
    ]);

    expect(canView(user, 'system.users')).toBe(true);
    expect(canEditCatalog(user)).toBe(true);
    expect(canEditPriceTypes(user)).toBe(true);
    expect(canEditRoles(user)).toBe(true);
    expect(canDeleteRoles(user)).toBe(false);
    expect(canDeleteMedia(user)).toBe(false);
  });
});
