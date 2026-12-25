import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { RolesDataGrid } from './roles-data-grid';

import type { PermissionCatalog, StaffRole } from '@admin/roles/model';

const catalog: PermissionCatalog = {
  groups: [
    {
      title: 'Продаж',
      sections: [{ code: 'sales.orders', title: 'Замовлення', actions: ['view', 'edit'] }],
    },
  ],
  specials: [],
};

const role = (title: string, permissions: string[], isLocked = false): StaffRole => ({
  id: title,
  key: title,
  title,
  description: '',
  isLocked,
  userCount: 1,
  permissions: new Set(permissions),
  version: 1,
});

describe('RolesDataGrid', () => {
  it('names the blocks a role opens, flags a role without rights, and has no pencil for the administrator', () => {
    render(
      <RolesDataGrid
        catalog={catalog}
        error={false}
        loading={false}
        onEdit={vi.fn()}
        onRetry={vi.fn()}
        onView={vi.fn()}
        rows={[
          role('Адміністратор', [], true),
          role('Менеджер', ['sales.orders:view']),
          role('Порожня', []),
        ]}
      />,
    );

    expect(screen.getByText('Усе, крім змін SEO')).toBeTruthy();
    expect(screen.getByText('Продаж')).toBeTruthy();
    expect(
      screen.getByText('Немає жодного права: користувач побачить порожню адмінку'),
    ).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Редагувати роль Адміністратор' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Редагувати роль Менеджер' })).toBeTruthy();
  });
});
