import { describe, expect, it } from 'vitest';

import {
  mapPermissionCatalog,
  mapStaffRoles,
  toChangeRoleBody,
  toCreateRoleBody,
} from './role.mapper';

describe('role mapper', () => {
  it('turns the permission list of a role into a set', () => {
    const [role] = mapStaffRoles([
      {
        id: 'r-1',
        key: 'role-1',
        title: 'Склад',
        description: '',
        isLocked: false,
        userCount: 2,
        permissions: ['catalog.products:view'],
        version: 7,
      },
    ]);
    expect(role.permissions.has('catalog.products:view')).toBe(true);
    expect(role).toMatchObject({ title: 'Склад', userCount: 2, version: 7 });
  });

  it('refuses an unknown action in the catalog', () => {
    expect(() =>
      mapPermissionCatalog({
        groups: [{ title: 'Каталог', sections: [{ code: 'x', title: 'X', actions: ['print'] }] }],
        specials: [],
      }),
    ).toThrow();
  });

  it('sends trimmed texts, an empty description as null, and sorted codes with the version', () => {
    expect(
      toChangeRoleBody(
        { title: ' Склад ', description: ' ', permissions: new Set(['b:view', 'a:view']) },
        3,
      ),
    ).toEqual({ title: 'Склад', description: null, permissions: ['a:view', 'b:view'], version: 3 });
    expect(
      toCreateRoleBody({ title: 'Склад', description: 'Залишки', copyFromRoleId: null }),
    ).toEqual({ title: 'Склад', description: 'Залишки', copyFromRoleId: null });
  });
});
