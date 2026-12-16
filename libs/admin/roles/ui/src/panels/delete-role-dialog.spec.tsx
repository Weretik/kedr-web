import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeleteRoleDialog } from './delete-role-dialog';

import type { StaffRole } from '@admin/roles/model';

const role = (id: string, title: string, userCount = 0, isLocked = false): StaffRole => ({
  id,
  key: id,
  title,
  description: '',
  isLocked,
  userCount,
  permissions: new Set(),
  version: 1,
});

const roles = [
  role('admin', 'Адміністратор', 1, true),
  role('m', 'Менеджер'),
  role('s', 'Склад', 2),
];

describe('DeleteRoleDialog', () => {
  it('moves the users of the role to the picked replacement, never to the administrator', () => {
    const onConfirm = vi.fn();
    render(
      <DeleteRoleDialog
        deleting={false}
        onCancel={vi.fn()}
        onConfirm={onConfirm}
        role={roles[2]}
        roles={roles}
      />,
    );

    expect(screen.getByText(/користувачів: 2/)).toBeTruthy();
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Нова роль для цих користувачів' }));
    expect(screen.queryByRole('option', { name: 'Адміністратор' })).toBeNull();
    fireEvent.click(screen.getByRole('option', { name: 'Менеджер' }));
    fireEvent.click(screen.getByRole('button', { name: 'Видалити роль' }));

    expect(onConfirm).toHaveBeenCalledWith('m');
  });

  it('deletes a role without users with no replacement', () => {
    const onConfirm = vi.fn();
    render(
      <DeleteRoleDialog
        deleting={false}
        onCancel={vi.fn()}
        onConfirm={onConfirm}
        role={roles[1]}
        roles={roles}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Видалити роль' }));
    expect(onConfirm).toHaveBeenCalledWith(null);
  });
});
