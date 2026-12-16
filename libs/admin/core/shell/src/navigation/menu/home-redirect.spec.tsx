import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { HomeRedirect } from './home-redirect';
import { AdminShellSessionProvider } from '../../providers/admin-shell-session-provider';

const renderRoot = (permissions: string[]) =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <AdminShellSessionProvider
        onLogout={async () => undefined}
        profileHref="/profile"
        user={{
          avatarUrl: null,
          cabinetTitle: 'Кабінет',
          email: 'staff@kedr.ua',
          fullName: 'Staff',
          isAdmin: false,
          permissions: new Set(permissions),
          roleBadge: 'Staff',
          roleLabel: 'Співробітник',
        }}
      >
        <Routes>
          <Route element={<HomeRedirect />} path="/" />
          <Route element={<div>Медіа</div>} path="/media" />
        </Routes>
      </AdminShellSessionProvider>
    </MemoryRouter>,
  );

describe('HomeRedirect', () => {
  it('opens the first section the role may view', () => {
    renderRoot(['catalog.media:view']);

    expect(screen.getByText('Медіа')).toBeTruthy();
  });

  it('explains that the role has no sections yet', () => {
    renderRoot(['extra.mobile-app']);

    expect(screen.getByText('Немає доступних розділів')).toBeTruthy();
  });
});
