import { fireEvent, render, screen } from '@testing-library/react';

import { CalculatorController } from './calculator-controller';

vi.mock('../lookup/lookup-action', () => ({
  lookupCodes: vi.fn().mockResolvedValue(null),
  findProducts: vi.fn().mockResolvedValue(null),
}));
vi.mock('../../actions/submit-quick-order', () => ({ submitQuickOrder: vi.fn() }));
it('opens paste and explains a failed lookup', async () => {
  render(<CalculatorController locale="uk" />);
  fireEvent.click(await screen.findByRole('button', { name: /Вставити список/ }));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '1 3' } });
  fireEvent.click(screen.getByRole('button', { name: /Перевірити/ }));
  expect(await screen.findByText(/Не вдалося перевірити/)).toBeTruthy();
});
it('imports, rechecks, submits only the worksheet and shows a receipt', async () => {
  const { lookupCodes } = await import('../lookup/lookup-action');
  const { submitQuickOrder } = await import('../../actions/submit-quick-order');
  vi.mocked(lookupCodes).mockResolvedValue({
    '12': { name: 'Handle', sku: '12', slug: 'handle', price: 385, inStock: true },
  });
  vi.mocked(submitQuickOrder).mockResolvedValue({
    kind: 'created',
    orderId: '12345678-abcd-1234-1234-123456789012',
  });
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  localStorage.setItem('cart_v1', 'separate');
  render(<CalculatorController locale="uk" />);
  fireEvent.click(await screen.findByRole('button', { name: /Вставити список/ }));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '12 х 2\n12 3' } });
  fireEvent.click(screen.getByRole('button', { name: /Перевірити/ }));
  fireEvent.click(await screen.findByRole('button', { name: /Додати ·/ }));
  expect(screen.getByDisplayValue('5')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Оформити/ }));
  fireEvent.change(await screen.findByPlaceholderText('+38 (0__) ___-__-__'), {
    target: { value: '0501234567' },
  });
  fireEvent.change(document.querySelector('input[name=firstName]')!, {
    target: { value: 'Олена' },
  });
  fireEvent.click(screen.getByRole('button', { name: /Надіслати/ }));
  expect(await screen.findByText(/№ 12345678/)).toBeTruthy();
  expect(submitQuickOrder).toHaveBeenCalledWith(
    expect.objectContaining({
      lines: [{ productId: '12', unitPrice: 385, title: 'Handle', quantity: 5 }],
    }),
  );
  expect(localStorage.getItem('cart_v1')).toBe('separate');
  expect(localStorage.getItem('kedr_calc_v1')).toBeNull();
});
