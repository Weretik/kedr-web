import { render, screen, fireEvent } from '@testing-library/react';

import { OrderPanel } from './order-panel';

it('preserves contacts on uncertainty and allows explicit retry', () => {
  const submit = vi.fn();
  render(
    <OrderPanel
      locale="ru"
      draft={{ firstName: 'Анна', phone: '' }}
      errors={{}}
      edit={vi.fn()}
      blur={vi.fn()}
      pending={false}
      result={{ kind: 'uncertain', messages: [] }}
      submit={submit}
      back={vi.fn()}
    />,
  );
  expect(screen.getByDisplayValue('Анна')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Повторить/ }));
  expect(submit).toHaveBeenCalledOnce();
});
