import { AdminLayout, AdminShellSessionProvider } from '@admin/core/shell';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

describe('Admin navigation', () => {
  it('shows read-only catalog and customer sections and keeps the nested section active', () => {
    render(
      <MemoryRouter initialEntries={['/customers/example-id']}>
        <AdminShellSessionProvider
          onLogout={async () => undefined}
          profileHref="/profile"
          user={{
            avatarUrl: null,
            cabinetTitle: 'Кабінет менеджера',
            email: 'olena@kedr.ua',
            fullName: 'Олена',
            isAdmin: false,
            permissions: new Set(['catalog.products:view', 'sales.customers:view']),
            roleBadge: 'Manager',
            roleLabel: 'Менеджер',
          }}
        >
          <Routes>
            <Route element={<AdminLayout />}>
              <Route path="customers/:counterpartyId" element={<p>Картка клієнта</p>} />
            </Route>
          </Routes>
        </AdminShellSessionProvider>
      </MemoryRouter>,
    );

    const navigation = screen.getAllByRole('navigation')[0];
    // Only the block with the current page opens by itself; «Каталог» is opened by its heading.
    fireEvent.click(within(navigation).getByRole('button', { name: 'Каталог' }));
    expect(within(navigation).getByRole('link', { name: 'Товари' })).toHaveAttribute(
      'href',
      '/catalog',
    );
    expect(within(navigation).getByRole('link', { name: 'Клієнти' })).toHaveAttribute(
      'href',
      '/customers',
    );
    expect(within(navigation).getByRole('link', { name: 'Клієнти' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.queryByRole('navigation', { name: 'Навігаційний шлях' })).toBeNull();
  });
});
