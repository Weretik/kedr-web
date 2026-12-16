import { describe, expect, it } from 'vitest';

import { groupState, toggleAction, toggleGroup, toggleSpecial } from './permission-set';

import type { PermissionGroup } from '../entities/permission-catalog';

const catalog: PermissionGroup = {
  title: 'Каталог',
  sections: [
    { code: 'catalog.products', title: 'Товари', actions: ['view', 'edit', 'delete'] },
    { code: 'catalog.price-types', title: 'Типи цін', actions: ['view', 'edit'] },
  ],
};

const sorted = (set: ReadonlySet<string>) => [...set].sort();

describe('permission set', () => {
  it('ticks view and edit together with delete', () => {
    expect(sorted(toggleAction(new Set(), 'catalog.products', 'delete', true))).toEqual([
      'catalog.products:delete',
      'catalog.products:edit',
      'catalog.products:view',
    ]);
  });

  it('takes edit and delete away with view', () => {
    const all = toggleAction(new Set(), 'catalog.products', 'delete', true);
    expect(sorted(toggleAction(all, 'catalog.products', 'view', false))).toEqual([]);
    expect(sorted(toggleAction(all, 'catalog.products', 'edit', false))).toEqual([
      'catalog.products:view',
    ]);
  });

  it('gives a whole group every action its sections have, and takes it back', () => {
    const full = toggleGroup(new Set(['extra.mobile-app']), catalog, true);
    expect(sorted(full)).toEqual([
      'catalog.price-types:edit',
      'catalog.price-types:view',
      'catalog.products:delete',
      'catalog.products:edit',
      'catalog.products:view',
      'extra.mobile-app',
    ]);
    expect(groupState(full, catalog)).toBe('all');
    expect(sorted(toggleGroup(full, catalog, false))).toEqual(['extra.mobile-app']);
  });

  it('tells a group with some rights from one with none', () => {
    expect(groupState(new Set(['catalog.products:view']), catalog)).toBe('some');
    expect(groupState(new Set(), catalog)).toBe('none');
  });

  it('switches a special action on and off', () => {
    const on = toggleSpecial(new Set(), 'extra.mobile-app', true);
    expect(sorted(on)).toEqual(['extra.mobile-app']);
    expect(sorted(toggleSpecial(on, 'extra.mobile-app', false))).toEqual([]);
  });
});
