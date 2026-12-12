import { fireEvent, render, screen } from '@testing-library/react';

import { Lines } from './lines';

it('rejects invalid quantity and removes explicitly', () => {
  const edit = vi.fn(),
    remove = vi.fn();
  render(
    <Lines
      locale="uk"
      rows={[{ sku: '1', name: 'A', slug: 'a', price: 3, inStock: true, quantity: 2 }]}
      edit={edit}
      remove={remove}
      invalid={vi.fn()}
    />,
  );
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '0' } });
  expect(edit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /Видалити/ }));
  expect(remove).toHaveBeenCalledWith('1');
});
