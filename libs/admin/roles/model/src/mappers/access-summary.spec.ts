import { describe, expect, it } from 'vitest';

import { groupSummary, lockedRoleNote, roleAccessSummary } from './access-summary';

import type { PermissionCatalog } from '../entities/permission-catalog';

const catalog: PermissionCatalog = {
  groups: [
    {
      title: 'Продаж',
      sections: [
        { code: 'sales.orders', title: 'Замовлення', actions: ['view', 'edit', 'delete'] },
      ],
    },
    {
      title: 'Система',
      sections: [{ code: 'system.users', title: 'Користувачі', actions: ['view', 'edit'] }],
    },
  ],
  specials: [{ code: 'extra.mobile-app', title: 'Мобільний застосунок' }],
};

describe('access summary', () => {
  it('names the groups a role may view', () => {
    expect(roleAccessSummary(new Set(['sales.orders:view']), false, catalog)).toBe('Продаж');
  });

  it('says «Усе» for «SEO-адмін» only; others with every right do not change SEO', () => {
    const seoAdmin = new Set(['extra.seo']);
    expect(roleAccessSummary(seoAdmin, true, catalog)).toBe('Усе');
    expect(lockedRoleNote(seoAdmin)).toContain('лише вона змінює SEO');
    expect(roleAccessSummary(new Set(), true, catalog)).toBe('Усе, крім змін SEO');
    expect(lockedRoleNote(new Set())).toContain('SEO лише переглядає');
    const every = new Set([
      'sales.orders:view',
      'sales.orders:edit',
      'sales.orders:delete',
      'system.users:view',
      'system.users:edit',
      'extra.mobile-app',
    ]);
    expect(roleAccessSummary(every, false, catalog)).toBe('Усе, крім змін SEO');
  });

  it('shows a dash for a role that opens no section', () => {
    expect(roleAccessSummary(new Set(['extra.mobile-app']), false, catalog)).toBe('—');
  });

  it('counts the actions of a group', () => {
    const group = catalog.groups[0];
    expect(groupSummary(new Set(['sales.orders:view', 'sales.orders:edit']), group)).toBe(
      'перегляд 1 · редагування 1',
    );
    expect(groupSummary(new Set(), group)).toBe('немає доступу');
  });
});
