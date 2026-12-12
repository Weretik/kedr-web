import { render, screen } from '@testing-library/react';

import { LocaleSwitch } from './locale-switch';

vi.mock('next/navigation', () => ({ usePathname: () => '/uk/order-calculator' }));
it('keeps calculator locale links private', () => {
  render(<LocaleSwitch locale="uk" label="locale" />);
  const ru = screen.getByRole('link', { name: 'RU' });
  expect(ru.getAttribute('href')).toBe('/ru/order-calculator');
  expect(ru.getAttribute('rel')).toBe('nofollow');
});
