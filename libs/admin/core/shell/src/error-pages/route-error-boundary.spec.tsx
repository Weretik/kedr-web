import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { NotFoundPage } from './not-found-page';
import { RouteErrorBoundary } from './route-error-boundary';

let shouldThrow = true;

function Broken() {
  if (shouldThrow) {
    throw new Error('boom');
  }
  return <p>Працює</p>;
}

describe('error pages', () => {
  it('shows the 500 page instead of a white screen and recovers on retry', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    shouldThrow = true;
    render(
      <RouteErrorBoundary>
        <Broken />
      </RouteErrorBoundary>,
    );

    expect(screen.getByRole('heading', { name: 'Щось пішло не так' })).toBeTruthy();
    expect(screen.getByText('500')).toBeTruthy();

    shouldThrow = false;
    fireEvent.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));
    expect(screen.getByText('Працює')).toBeTruthy();
  });

  it('clears the error when another page opens', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    shouldThrow = true;
    const page = (path: string) => (
      <RouteErrorBoundary resetKey={path}>
        <Broken />
      </RouteErrorBoundary>
    );
    const { rerender } = render(page('/reports/abc'));
    expect(screen.getByText('500')).toBeTruthy();

    shouldThrow = false;
    rerender(page('/reports/overview'));
    expect(screen.getByText('Працює')).toBeTruthy();
  });

  it('shows the 404 page with a link to the dashboard', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Сторінку не знайдено' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'На головну' }).getAttribute('href')).toBe(
      '/dashboard',
    );
  });
});
