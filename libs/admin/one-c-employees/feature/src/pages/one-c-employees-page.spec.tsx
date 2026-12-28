import { useGetOneCEmployeesQuery } from '@admin/one-c-employees/data-access';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { OneCEmployeesPage } from './one-c-employees-page';

import type { CreateUserPanelProps } from '../one-c-employees.routes';

vi.mock('@admin/one-c-employees/data-access', () => ({ useGetOneCEmployeesQuery: vi.fn() }));

const Panel = ({ employee, onClose, onCreated }: CreateUserPanelProps) => (
  <button
    onClick={() => {
      onCreated('Користувача створено.');
      onClose();
    }}
  >
    {`${employee.name} ${employee.email}`}
  </button>
);

describe('OneCEmployeesPage', () => {
  beforeEach(() => {
    vi.mocked(useGetOneCEmployeesQuery).mockReturnValue({
      data: {
        syncedAt: null,
        items: [
          { id: 'АлЛуб', name: 'АлЛуб', email: 'al@example.com', phone: null },
          { id: 'Магазин', name: 'Магазин', email: null, phone: null },
        ],
      },
      isError: false,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetOneCEmployeesQuery>);
  });

  it('opens the new user from the employee and shows the notice', () => {
    render(<OneCEmployeesPage CreateUserPanel={Panel} userEmails={[]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Створити користувача з АлЛуб' }));
    fireEvent.click(screen.getByRole('button', { name: 'АлЛуб al@example.com' }));

    expect(screen.getByText('Користувача створено.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'АлЛуб al@example.com' })).toBeNull();
  });

  it('searches, and says when 1C has not been read yet', () => {
    render(<OneCEmployeesPage CreateUserPanel={Panel} userEmails={null} />);
    expect(screen.getByText('З 1С ще не оновлювали')).toBeTruthy();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Пошук співробітника' }), {
      target: { value: 'мага' },
    });

    expect(screen.getAllByText('Магазин').length).toBeGreaterThan(0);
    expect(screen.queryByText('АлЛуб')).toBeNull();
  });
});
