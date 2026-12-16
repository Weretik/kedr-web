import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PermissionMatrix } from './permission-matrix';

import type { PermissionCatalog } from '@admin/roles/model';

const catalog: PermissionCatalog = {
  groups: [
    {
      title: 'Каталог',
      sections: [
        { code: 'catalog.products', title: 'Товари', actions: ['view', 'edit', 'delete'] },
        { code: 'catalog.price-types', title: 'Типи цін', actions: ['view', 'edit'] },
      ],
    },
  ],
  specials: [],
};

describe('PermissionMatrix', () => {
  it('ticks view and edit together with delete', () => {
    const onChange = vi.fn();
    render(<PermissionMatrix catalog={catalog} onChange={onChange} permissions={new Set()} />);

    fireEvent.click(screen.getByRole('checkbox', { name: 'Товари: видалення' }));

    expect([...onChange.mock.calls[0][0]].sort()).toEqual([
      'catalog.products:delete',
      'catalog.products:edit',
      'catalog.products:view',
    ]);
  });

  it('shows a dash where a section has no such action', () => {
    render(<PermissionMatrix catalog={catalog} onChange={vi.fn()} permissions={new Set()} />);

    expect(screen.queryByRole('checkbox', { name: 'Типи цін: видалення' })).toBeNull();
    expect(screen.getByText('—')).toBeTruthy();
  });

  it('gives the whole block from its checkbox and shows a summary when read-only', () => {
    const onChange = vi.fn();
    const { unmount } = render(
      <PermissionMatrix catalog={catalog} onChange={onChange} permissions={new Set()} />,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Усі права: Каталог' }));
    expect(onChange.mock.calls[0][0].size).toBe(5);
    unmount();

    render(<PermissionMatrix catalog={catalog} permissions={new Set(['catalog.products:view'])} />);
    expect(screen.getByText('перегляд 1')).toBeTruthy();
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});
