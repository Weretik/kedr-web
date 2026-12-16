import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

import { RequireAdminSession } from './require-admin-session';
import { setSessionState } from '../session/session-store';

import type { SessionUser } from '../session/session-user';

const staff = (roles: string[], permissions: string[] = []): SessionUser => ({
  id: 'u-1',
  email: 'staff@kedr.ua',
  fullName: 'Олена',
  avatarUrl: null,
  roles,
  permissions: new Set(permissions),
  roleTitle: null,
});

function LoginProbe() {
  const location = useLocation();
  return <p>Логін: {location.search}</p>;
}

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<LoginProbe />} path="/login" />
        <Route
          element={
            <RequireAdminSession>{(user) => <p>Кабінет {user.fullName}</p>}</RequireAdminSession>
          }
          path="*"
        />
      </Routes>
    </MemoryRouter>,
  );

describe('RequireAdminSession', () => {
  it('sends a guest to the login page with the return path', () => {
    setSessionState({ status: 'anonymous' });
    renderAt('/orders/7');

    expect(screen.getByText(`Логін: ?returnTo=${encodeURIComponent('/orders/7')}`)).toBeTruthy();
  });

  it('shows "no access" to a signed-in customer', () => {
    setSessionState({ status: 'authenticated', user: staff(['User']) });
    renderAt('/dashboard');

    expect(screen.getByRole('heading', { name: 'Немає доступу' })).toBeTruthy();
  });

  it('renders the admin for a manager', () => {
    setSessionState({ status: 'authenticated', user: staff(['Manager'], ['overview:view']) });
    renderAt('/dashboard');

    expect(screen.getByText('Кабінет Олена')).toBeTruthy();
  });
});
