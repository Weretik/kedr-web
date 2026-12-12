import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { OrderCalculatorController } from './order-calculator-controller';

import type { CalculatorActions } from './calculator-actions';

const product = (code: number, extra = {}) => ({
  code,
  title: `Ручка ${code}`,
  slug: `r-${code}`,
  unitPrice: 100,
  inStock: true,
  ...extra,
});
const phone = { display: '068 713 5049', e164: '+380687135049' };

const setup = (actions: Partial<CalculatorActions> = {}) => {
  const all: CalculatorActions = {
    search: vi.fn(async () => ({ kind: 'ok' as const, products: [product(7)] })),
    lookup: vi.fn(async (input: unknown) => {
      const { codes } = input as { codes: number[] };
      return {
        codes: Object.fromEntries(
          codes.map((code) => [
            code,
            code === 2
              ? { state: 'missing' as const }
              : { state: 'found' as const, product: product(code) },
          ]),
        ),
        names: {},
      };
    }),
    submit: vi.fn(async () => ({
      kind: 'created' as const,
      orderId: '550e8400-e29b-41d4-a716-446655440000',
    })),
    ...actions,
  };
  render(
    <OrderCalculatorController
      locale="uk"
      company="Class Kedr"
      phone={phone}
      title="Калькулятор"
      actions={all}
    />,
  );
  return all;
};

describe('OrderCalculatorController', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/uk/order-calculator');
  });

  it('restores the saved calculation, loads its products and leaves the cart alone', async () => {
    localStorage.setItem(
      'kedr_order_calculator_v1',
      JSON.stringify({
        v: 1,
        entries: [
          { code: 1, quantity: 3 },
          { code: 2, quantity: 1 },
        ],
        prices: {},
      }),
    );
    localStorage.setItem('cart_v1', 'untouched');
    const actions = setup();
    expect(await screen.findByText('Ручка 1')).toBeTruthy();
    expect(actions.lookup).toHaveBeenCalledWith({ locale: 'uk', codes: [1, 2], names: [] });
    expect(screen.getByText(/Більше не продається на сайті/)).toBeTruthy();
    expect(localStorage.getItem('cart_v1')).toBe('untouched');
  });

  it('opens a shared link instead of the saved calculation and removes the fragment', async () => {
    window.history.replaceState(null, '', '/uk/order-calculator#items=5x4');
    setup();
    expect(await screen.findByText('Ручка 5')).toBeTruthy();
    expect(screen.getByText(/Відкрито розрахунок з посилання/)).toBeTruthy();
    expect(window.location.hash).toBe('');
  });

  it('finds a product, adds it and sends the order, then clears the calculation', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const actions = setup();
    const box = await screen.findByRole('combobox');
    fireEvent.change(box, { target: { value: 'ручка' } });
    await act(async () => vi.advanceTimersByTimeAsync(300));
    fireEvent.focus(box);
    fireEvent.click(await screen.findByRole('option', { name: /Ручка 7/ }));
    expect(await screen.findByText('Ручка 7')).toBeTruthy();
    vi.useRealTimers();

    const [name] = screen.getAllByRole('textbox', { name: /Ім’я/ });
    const [tel] = screen.getAllByRole('textbox', { name: /Телефон/ });
    fireEvent.change(name!, { target: { value: 'Ірина' } });
    fireEvent.change(tel!, { target: { value: '0501234567' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Оформити замовлення' })[0]!);

    expect(await screen.findByText('Замовлення прийнято')).toBeTruthy();
    expect(actions.submit).toHaveBeenCalledTimes(1);
    expect(actions.submit).toHaveBeenCalledWith(
      expect.objectContaining({
        lines: [expect.objectContaining({ productId: '7', quantity: 1 })],
        requestKey: expect.any(String),
      }),
    );
    await waitFor(() => expect(localStorage.getItem('kedr_order_calculator_v1')).toBeNull());
  });
});
