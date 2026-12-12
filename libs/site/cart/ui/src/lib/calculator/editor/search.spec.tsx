import { render, screen, fireEvent } from '@testing-library/react';

import { Search } from './search';

it('adds selected quantity at variant price', () => {
  const add = vi.fn();
  const product = { sku: '7', price: 12, name: 'A', slug: 'a', inStock: true };
  render(
    <Search
      locale="uk"
      query="7"
      change={vi.fn()}
      page={1}
      load={vi.fn()}
      hits={{ products: [product], models: [], pages: 1 }}
      loading={false}
      add={add}
    />,
  );
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '20' } });
  fireEvent.click(screen.getByRole('button', { name: 'Додати' }));
  expect(add).toHaveBeenCalledWith({ ...product, quantity: 20 });
});
