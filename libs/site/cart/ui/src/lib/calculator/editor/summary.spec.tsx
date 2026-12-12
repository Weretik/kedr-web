import { render, screen, fireEvent } from '@testing-library/react';

import { Summary } from './summary';

it('shows units and prevents blocked checkout', () => {
  const run = vi.fn();
  render(
    <Summary
      locale="uk"
      rows={[{ sku: '1', name: 'A', slug: 'a', price: 3, inStock: false, quantity: 2 }]}
      action={run}
    />,
  );
  expect(screen.getByText(/2 шт/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Оформити/ }));
  expect(run).not.toHaveBeenCalled();
});
