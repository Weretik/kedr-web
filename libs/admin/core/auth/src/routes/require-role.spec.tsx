import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { RequireRole } from './require-role';
import { setSessionState } from '../session/session-store';
import { canView } from '../session/session-user';

import type { SessionUser } from '../session/session-user';

const canManageUsers = (user: SessionUser) => canView(user, 'system.users');

const renderUsersRoute = () =>
  render(
    <MemoryRouter initialEntries={['/users']}>
      <Routes>
        <Route element={<RequireRole allow={canManageUsers} />}>
          <Route element={<p>Сторінка користувачів</p>} path="users" />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

describe('RequireRole', () => {
  it('opens the section for a role with its view permission', () => {
    setSessionState({
      status: 'authenticated',
      user: {
        id: '1',
        email: 'a@kedr.ua',
        fullName: 'A',
        roles: ['Admin'],
        permissions: new Set(['system.users:view']),
        roleTitle: null,
        avatarUrl: null,
      },
    });
    renderUsersRoute();

    expect(screen.getByText('Сторінка користувачів')).toBeTruthy();
  });

  it('shows "no access" without the permission', () => {
    setSessionState({
      status: 'authenticated',
      user: {
        id: '2',
        email: 'm@kedr.ua',
        fullName: 'M',
        roles: ['Manager'],
        permissions: new Set(['overview:view']),
        roleTitle: null,
        avatarUrl: null,
      },
    });
    renderUsersRoute();

    expect(screen.getByRole('heading', { name: 'Немає доступу' })).toBeTruthy();
    expect(screen.queryByText('Сторінка користувачів')).toBeNull();
  });
});
