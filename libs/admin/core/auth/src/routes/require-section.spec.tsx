import { CanDelete, CanEdit } from '@admin/shared/access';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { RequireSection } from './require-section';
import { setSessionState } from '../session/session-store';

const signInWith = (permissions: string[]) =>
  setSessionState({
    status: 'authenticated',
    user: {
      id: '1',
      email: 'staff@kedr.ua',
      fullName: 'Staff',
      roles: ['role-1'],
      permissions: new Set(permissions),
      roleTitle: null,
      avatarUrl: null,
    },
  });

const renderGalleryRoute = () =>
  render(
    <MemoryRouter initialEntries={['/gallery']}>
      <Routes>
        <Route element={<RequireSection sections={['site.gallery']} />}>
          <Route
            element={
              <>
                <p>Галерея</p>
                <CanEdit>
                  <button type="button">Додати фото</button>
                </CanEdit>
                <CanDelete>
                  <button type="button">Видалити</button>
                </CanDelete>
              </>
            }
            path="gallery"
          />
        </Route>
      </Routes>
    </MemoryRouter>,
  );

describe('RequireSection', () => {
  it('shows "no access" without the view of the section', () => {
    signInWith(['overview:view']);
    renderGalleryRoute();

    expect(screen.getByRole('heading', { name: 'Немає доступу' })).toBeTruthy();
    expect(screen.queryByText('Галерея')).toBeNull();
  });

  it('opens the page read-only for a role that may only view', () => {
    signInWith(['site.gallery:view']);
    renderGalleryRoute();

    expect(screen.getByText('Галерея')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Додати фото' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Видалити' })).toBeNull();
  });

  it('shows edit without delete for a role that may edit', () => {
    signInWith(['site.gallery:view', 'site.gallery:edit']);
    renderGalleryRoute();

    expect(screen.getByRole('button', { name: 'Додати фото' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Видалити' })).toBeNull();
  });

  it('shows every action for a role that may delete', () => {
    signInWith(['site.gallery:view', 'site.gallery:edit', 'site.gallery:delete']);
    renderGalleryRoute();

    expect(screen.getByRole('button', { name: 'Додати фото' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Видалити' })).toBeTruthy();
  });
});
