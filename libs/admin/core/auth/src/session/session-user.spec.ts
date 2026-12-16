import { describe, expect, it } from 'vitest';

import {
  canDeleteMedia,
  canEditCatalog,
  canEditPriceTypes,
  canManageBackgroundTasks,
  canManageRequisites,
  canManageUsers,
  canViewReports,
  isStaff,
  toSessionRoles,
} from './session-user';

import type { SessionRole, SessionUser } from './session-user';

const userWith = (roles: SessionRole[]): SessionUser => ({
  avatarUrl: null,
  email: 'staff@kedr.ua',
  fullName: 'Staff',
  id: '1',
  roles,
});

describe('session user rules', () => {
  it('lets an SEO specialist into the admin and edit the site catalog', () => {
    const seo = userWith(['Seo']);

    expect(isStaff(seo)).toBe(true);
    expect(canEditCatalog(seo)).toBe(true);
  });

  it('keeps users, requisites, and media deletion for administrators', () => {
    const seo = userWith(['Seo']);

    expect(canManageUsers(seo)).toBe(false);
    expect(canManageRequisites(seo)).toBe(false);
    expect(canManageBackgroundTasks(seo)).toBe(false);
    expect(canDeleteMedia(seo)).toBe(false);
  });

  it('opens sales reports to administrators only', () => {
    expect(canViewReports(userWith(['Admin']))).toBe(true);
    expect(canViewReports(userWith(['Manager']))).toBe(false);
    expect(canViewReports(userWith(['Seo']))).toBe(false);
  });

  it('keeps catalog structure closed to a manager', () => {
    expect(canEditCatalog(userWith(['Manager']))).toBe(false);
  });

  it('lets every product manager role, not a customer, set the currency of a price type', () => {
    expect(canEditPriceTypes(userWith(['Manager']))).toBe(true);
    expect(canEditPriceTypes(userWith(['Admin']))).toBe(true);
    expect(canEditPriceTypes(userWith(['Seo']))).toBe(true);
    expect(canEditPriceTypes(userWith(['User']))).toBe(false);
  });
});

describe('toSessionRoles', () => {
  it('keeps the roles this app knows and drops the rest', () => {
    expect(toSessionRoles(['Admin', 'Accountant', 'Seo'])).toEqual(['Admin', 'Seo']);
  });
});
