import { render, screen } from '@testing-library/react';

import { CurrencyTotals } from './currency-totals';

const text = () => (screen.getByRole('list').textContent ?? '').replace(/[  ]/g, ' ');

describe('CurrencyTotals', () => {
  it('shows one «Разом» for a single currency', () => {
    render(<CurrencyTotals totals={[{ currency: 'UAH', amount: 48, adjustmentAmount: 0 }]} />);
    expect(text()).toBe('Разом48,00 ₴');
  });

  it('marks a preliminary total and says when it is not known yet', () => {
    render(
      <CurrencyTotals
        preliminary
        totals={[{ currency: 'USD', amount: null, adjustmentAmount: 0 }]}
      />,
    );
    expect(text()).toBe('Разом (попередньо)Очікуємо розрахунок');
  });

  it('shows every currency on its own line with its count and adjustment, never one sum', () => {
    render(
      <CurrencyTotals
        totals={[
          { currency: 'UAH', amount: 9324, adjustmentAmount: -160, lineCount: 3 },
          { currency: 'USD', amount: 456.5, adjustmentAmount: -3.2, lineCount: 3 },
        ]}
      />,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(text()).toContain('У гривнях · 3 позиції9 324,00 ₴Знижка: −160,00 ₴');
    expect(text()).toContain('У доларах · 3 позиції456,50 $Знижка: −3,20 $');
    expect(text()).not.toMatch(/Разом/);
  });
});
