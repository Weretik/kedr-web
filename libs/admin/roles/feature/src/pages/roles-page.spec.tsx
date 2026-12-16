import {
  useCreateStaffRoleMutation,
  useDeleteStaffRoleMutation,
  useGetPermissionCatalogQuery,
  useGetStaffRolesQuery,
  useUpdateStaffRoleMutation,
} from '@admin/roles/data-access';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { RolesPage } from './roles-page';

import type { StaffRole } from '@admin/roles/model';

vi.mock('@admin/roles/data-access', () => ({
  useCreateStaffRoleMutation: vi.fn(),
  useDeleteStaffRoleMutation: vi.fn(),
  useGetPermissionCatalogQuery: vi.fn(),
  useGetStaffRolesQuery: vi.fn(),
  useUpdateStaffRoleMutation: vi.fn(),
}));

const manager: StaffRole = {
  id: 'm',
  key: 'Manager',
  title: 'Менеджер',
  description: '',
  isLocked: false,
  userCount: 3,
  permissions: new Set(['catalog.products:view']),
  version: 1,
};
const catalog = {
  groups: [
    {
      title: 'Каталог',
      sections: [{ code: 'catalog.products', title: 'Товари', actions: ['view', 'edit'] }],
    },
  ],
  specials: [],
};
const create = vi.fn();
const update = vi.fn();
const mutation = (trigger: unknown) => [trigger, { isLoading: false }];

describe('RolesPage', () => {
  beforeEach(() => {
    create.mockReset();
    update.mockReset();
    vi.mocked(useGetStaffRolesQuery).mockReturnValue({
      data: [manager],
      isError: false,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetStaffRolesQuery>);
    vi.mocked(useGetPermissionCatalogQuery).mockReturnValue({
      data: catalog,
      isError: false,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetPermissionCatalogQuery>);
    vi.mocked(useCreateStaffRoleMutation).mockReturnValue(
      mutation(create) as unknown as ReturnType<typeof useCreateStaffRoleMutation>,
    );
    vi.mocked(useUpdateStaffRoleMutation).mockReturnValue(
      mutation(update) as unknown as ReturnType<typeof useUpdateStaffRoleMutation>,
    );
    vi.mocked(useDeleteStaffRoleMutation).mockReturnValue(
      mutation(vi.fn()) as unknown as ReturnType<typeof useDeleteStaffRoleMutation>,
    );
  });

  it('opens the rights table of a new role right after «Створити»', async () => {
    const created = { ...manager, id: 'w', key: 'role-w', title: 'Склад', userCount: 0 };
    create.mockReturnValue({ unwrap: () => Promise.resolve(created) });
    render(<RolesPage canDelete canEdit />);

    fireEvent.click(screen.getByRole('button', { name: 'Створити роль' }));
    fireEvent.change(screen.getByLabelText(/Назва ролі/), { target: { value: 'Склад' } });
    fireEvent.click(screen.getByRole('button', { name: 'Створити' }));

    await waitFor(() => expect(screen.getByText('Редагування ролі')).toBeTruthy());
    expect(create).toHaveBeenCalledWith({ title: 'Склад', description: '', copyFromRoleId: null });
    expect(screen.getByRole('checkbox', { name: 'Товари: редагування' })).toBeTruthy();
  });

  it('saves the ticked rights with the role version', async () => {
    update.mockReturnValue({ unwrap: () => Promise.resolve(manager) });
    render(<RolesPage canDelete={false} canEdit />);

    fireEvent.click(screen.getByRole('button', { name: 'Редагувати роль Менеджер' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Товари: редагування' }));
    expect(screen.queryByRole('button', { name: 'Видалити роль' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() => expect(update).toHaveBeenCalled());
    const { draft, role } = update.mock.calls[0][0];
    expect(role.version).toBe(1);
    expect([...draft.permissions].sort()).toEqual([
      'catalog.products:edit',
      'catalog.products:view',
    ]);
  });

  it('gives a read-only role no create button and no pencil', () => {
    render(<RolesPage canDelete={false} canEdit={false} />);

    expect(screen.queryByRole('button', { name: 'Створити роль' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Редагувати роль Менеджер' })).toBeNull();
  });
});
