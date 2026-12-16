import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@mui/x-charts/SparkLineChart', () => ({ SparkLineChart: () => null }));

import { SalesByMonthTable } from './sales-by-month-table';

const plain = (text: string | null) => (text ?? '').replace(/\s/g, ' ');

const product = {
  productKey: 'ручка',
  productName: 'Ручка А (шт.)',
  productCode: null,
  months: [
    {
      month: '2026-11-01',
      quantity: 3,
      turnover: [
        { currency: 'USD', amount: 30 },
        { currency: 'UAH', amount: 900 },
      ],
    },
    { month: '2026-12-01', quantity: 2, turnover: [{ currency: 'USD', amount: 20 }] },
  ],
  totalQuantity: 5,
  totalTurnover: [{ currency: 'USD', amount: 50 }],
};

const show = (measure: 'turnover' | 'quantity') =>
  render(
    <SalesByMonthTable
      measure={measure}
      months={['2026-10-01', '2026-11-01', '2026-12-01']}
      products={[product]}
    />,
  );

describe('SalesByMonthTable', () => {
  it('shows one dollar number per month and the year total, never hryvnia', () => {
    show('turnover');

    expect(screen.getByRole('columnheader', { name: 'жов 26' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Разом, $' })).toBeTruthy();
    expect(screen.getByText('Не звʼязано з товаром')).toBeTruthy();
    const cells = within(screen.getAllByRole('row')[1] as HTMLElement).getAllByRole('cell');
    expect(cells.map((cell) => plain(cell.textContent)).slice(2)).toEqual([
      '',
      '30 $',
      '20 $',
      '50 $',
    ]);
    expect(screen.queryByText(/грн/)).toBeNull();
    expect(screen.getByRole('img', { name: 'Динаміка продажів, $: Ручка А (шт.)' })).toBeTruthy();
  });

  it('shows pieces when the quantity is chosen', () => {
    show('quantity');

    expect(screen.getByRole('columnheader', { name: 'Разом, шт.' })).toBeTruthy();
    const cells = within(screen.getAllByRole('row')[1] as HTMLElement).getAllByRole('cell');
    expect(cells.map((cell) => plain(cell.textContent)).slice(2)).toEqual(['', '3', '2', '5']);
  });
});
