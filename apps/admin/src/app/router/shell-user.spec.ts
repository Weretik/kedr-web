import { describe, expect, it } from 'vitest';

import { toShellUser } from './shell-user';

import type { SessionUser } from '@admin/core/auth';

const userWith = (roles: string[], permissions: string[] = []): SessionUser => ({
  avatarUrl: null,
  email: 'staff@kedr.ua',
  fullName: 'Staff',
  id: '1',
  permissions: new Set(permissions),
  roleTitle: null,
  roles,
});

describe('toShellUser', () => {
  it('gives an SEO specialist their own cabinet and passes the role permissions to the menu', () => {
    const shellUser = toShellUser(userWith(['Seo'], ['site.home:view']));

    expect([...shellUser.permissions]).toEqual(['site.home:view']);
    expect(shellUser).toMatchObject({
      cabinetTitle: 'Кабінет SEO-спеціаліста',
      isAdmin: false,
      roleBadge: 'SEO',
      roleLabel: 'SEO-спеціаліст',
    });
  });

  it('keeps the admin and manager texts', () => {
    expect(toShellUser(userWith(['Admin'])).cabinetTitle).toBe('Кабінет адміністратора');
    expect(toShellUser(userWith(['Manager'])).roleBadge).toBe('Manager');
    expect(toShellUser(userWith(['Admin'])).isAdmin).toBe(true);
  });

  it('treats «SEO-адмін» as an administrator with its own name', () => {
    expect(toShellUser(userWith(['SeoAdmin']))).toMatchObject({
      cabinetTitle: 'Кабінет SEO-адміна',
      isAdmin: true,
      roleLabel: 'SEO-адмін',
    });
  });

  it('names a role made in «Ролі та доступ» by its title', () => {
    const shellUser = toShellUser({ ...userWith(['role-1']), roleTitle: 'Склад' });

    expect(shellUser.roleLabel).toBe('Склад');
    expect(shellUser.cabinetTitle).toBe('Кабінет співробітника');
  });
});
