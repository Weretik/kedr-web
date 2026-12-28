import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { CheckoutSummary } from './checkout-summary';

import type { ComponentProps } from 'react';

const props = (
  change: Partial<ComponentProps<typeof CheckoutSummary>> = {},
): ComponentProps<typeof CheckoutSummary> => ({
  totals: [{ currency: 'UAH', amount: 9324, adjustmentAmount: -160, lineCount: 3 }],
  preliminary: false,
  split: false,
  comment: '',
  commentMaxLength: 900,
  blocker: null,
  calculating: false,
  submitting: false,
  savingDraft: false,
  onCommentChange: vi.fn(),
  onDeliveryDateChange: vi.fn(),
  onSubmit: vi.fn(),
  onSaveDraft: vi.fn(),
  ...change,
});
const plain = (text: string | null) => (text ?? '').replace(/[  ]/g, ' ');

describe('CheckoutSummary', () => {
  it('shows one total and one order for a single currency', () => {
    const onSubmit = vi.fn();
    render(<CheckoutSummary {...props({ onSubmit })} />);

    expect(plain(screen.getByRole('region', { name: 'Підсумок' }).textContent)).toContain(
      'Разом9 324,00 ₴',
    );
    expect(screen.queryByText(/2 замовлення/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Оформити замовлення' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('shows each currency apart and says two orders go to 1C for a mixed set', () => {
    render(
      <CheckoutSummary
        {...props({
          split: true,
          totals: [
            { currency: 'UAH', amount: 9324, adjustmentAmount: 0, lineCount: 3 },
            { currency: 'USD', amount: 456.5, adjustmentAmount: 0, lineCount: 3 },
          ],
        })}
      />,
    );

    const text = plain(screen.getByRole('region', { name: 'Підсумок' }).textContent);
    expect(text).toContain('У гривнях · 3 позиції9 324,00 ₴');
    expect(text).toContain('У доларах · 3 позиції456,50 $');
    expect(
      screen.getByText('2 замовлення в 1С — окремо у гривнях і в доларах. Суми не додаються.'),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Оформити 2 замовлення' })).toBeTruthy();
  });

  it('says why the order cannot be sent and locks both actions', () => {
    render(<CheckoutSummary {...props({ blocker: 'Оберіть клієнта.' })} />);

    expect(screen.getByText('Оформлення недоступне: Оберіть клієнта.')).toBeTruthy();
    expect(
      (screen.getByRole('button', { name: 'Оформити замовлення' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect(
      (screen.getByRole('button', { name: 'Зберегти як чернетку' }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it('shows the calculation next to the button', () => {
    render(
      <CheckoutSummary
        {...props({ calculating: true, blocker: 'Розраховуємо актуальну суму…' })}
      />,
    );

    expect(screen.getByText('Розраховуємо актуальну суму…')).toBeTruthy();
    expect(screen.queryByText(/Оформлення недоступне/)).toBeNull();
  });

  it('passes the comment for the orders on', () => {
    const onCommentChange = vi.fn();
    render(<CheckoutSummary {...props({ onCommentChange, split: true })} />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Коментар до замовлень' }), {
      target: { value: 'Нова пошта, відділення 12' },
    });
    expect(onCommentChange).toHaveBeenCalledWith('Нова пошта, відділення 12');
  });
});
