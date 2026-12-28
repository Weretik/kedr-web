import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { EmployeesDataGrid } from './employees-data-grid';

const employee = (id: string, email: string | null) => ({ id, name: `${id}.`, email, phone: null });
const rows = [
  employee('АлЛуб', null),
  employee('АндШте', 'free@example.com'),
  employee('Магазин', 'taken@example.com'),
];
const grid = (users?: { userEmails: string[]; onCreateUser: () => void }) =>
  render(
    <div style={{ width: 1400, height: 600 }}>
      <EmployeesDataGrid
        error={false}
        loading={false}
        onRetry={vi.fn()}
        rows={rows}
        searching={false}
        users={users}
      />
    </div>,
  );

describe('EmployeesDataGrid', () => {
  it('offers a user only for an employee with a free email', () => {
    const onCreateUser = vi.fn();
    grid({ userEmails: ['taken@example.com'], onCreateUser });

    expect(screen.getByText('Немає email')).toBeTruthy();
    expect(screen.getByText('Вже є користувачем')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Створити користувача з АндШте.' }));
    expect(onCreateUser).toHaveBeenCalledWith(rows[1]);
  });

  it('has no «Користувач» column for a role that may not add users', () => {
    grid();

    expect(screen.queryByRole('columnheader', { name: 'Користувач' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Створити/ })).toBeNull();
  });
});
