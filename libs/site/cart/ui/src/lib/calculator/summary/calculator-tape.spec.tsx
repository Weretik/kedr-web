import { fireEvent, render, screen } from '@testing-library/react';

import { CalculatorTape } from './calculator-tape';
import { calculatorTotals } from '../../testing/calculator.fixture';

const props = {
  locale: 'uk' as const,
  totals: calculatorTotals({ blockedPositions: 2 }),
  draft: { firstName: 'Ірина', phone: '+38 (050) 123-45-67', comment: '' },
  fieldErrors: {},
  result: null,
  pending: false,
  canSubmit: true,
  phone: { display: '068 713 5049', e164: '+380687135049' },
  onDraftChange: vi.fn(),
  onFieldBlur: vi.fn(),
  onSubmit: vi.fn(),
};

describe('CalculatorTape', () => {
  beforeEach(() => vi.clearAllMocks());

  it('shows the totals, the lines left out and sends the order', () => {
    render(<CalculatorTape {...props} />);
    expect(screen.getByText('Не входять у суму')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Оформити замовлення' }));
    expect(props.onSubmit).toHaveBeenCalledTimes(1);
  });

  it('blocks sending when nothing can be ordered and while sending', () => {
    const { rerender } = render(
      <CalculatorTape
        {...props}
        totals={calculatorTotals({ orderablePositions: 0, total: 0, units: 0 })}
      />,
    );
    expect(screen.getByText('Немає товарів, які можна замовити')).toBeTruthy();
    expect(
      (screen.getByRole('button', { name: 'Оформити замовлення' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    rerender(<CalculatorTape {...props} pending />);
    expect(
      (screen.getByRole('button', { name: 'Надсилаємо…' }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it('after an unknown outcome gives the phone and a retry with the same order', () => {
    render(<CalculatorTape {...props} result={{ kind: 'uncertain', messages: [] }} />);
    expect(screen.getByRole('alert').textContent).toContain(
      'Не вдалося дізнатися, чи дійшло замовлення',
    );
    expect(screen.getByRole('link', { name: '068 713 5049' }).getAttribute('href')).toBe(
      'tel:+380687135049',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));
    expect(props.onSubmit).toHaveBeenCalled();
  });
});
