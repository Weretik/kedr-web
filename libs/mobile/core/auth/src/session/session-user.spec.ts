import { isAdmin, isStaff, toSessionRoles } from './session-user';

import type { SessionUser } from './session-user';

const userWith = (roles: readonly string[]): SessionUser => ({
  avatarUrl: null,
  email: 'o@kedr.ua',
  fullName: 'Олена',
  id: 'u-1',
  roles: toSessionRoles(roles),
});

describe('session user', () => {
  it('lets «SEO-адмін» in with the rights of an administrator', () => {
    expect(isStaff(userWith(['SeoAdmin']))).toBe(true);
    expect(isAdmin(userWith(['SeoAdmin']))).toBe(true);
  });

  it('keeps the other roles as they were', () => {
    expect(isAdmin(userWith(['Admin']))).toBe(true);
    expect(isStaff(userWith(['Manager']))).toBe(true);
    expect(isAdmin(userWith(['Manager']))).toBe(false);
    expect(isStaff(userWith(['Seo']))).toBe(false);
    expect(isStaff(userWith(['Unknown']))).toBe(false);
  });
});
