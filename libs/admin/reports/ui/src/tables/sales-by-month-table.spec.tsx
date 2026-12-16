import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@mui/x-charts/SparkLineChart', () => ({ SparkLineChart: () => null }));

import { SalesByMonthTable } from './sales-by-month-table';

const plain = (text: string | null) => (text ?? '').replace(/[  ]/g, ' ');

describe('SalesByMonthTable', () => {
  it('shows each month and the total, and marks an unlinked product', () => {
    render(
      <SalesByMonthTable
        months={['2026-10-01', '2026-11-01']}
        products={[
          {
            productKey: 'ручка',
            productName: 'Ручка А (шт.)',
            productCode: null,
            months: [
              { month: '2026-11-01', quantity: 3, turnover: [{ currency: 'USD', amount: 30 }] },
            ],
            totalQuantity: 3,
            totalTurnover: [{ currency: 'USD', amount: 30 }],
          },
        ]}
      />,
    );

    expect(screen.getByRole('columnheader', { name: 'жов 26' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Разом' })).toBeTruthy();
    expect(screen.getByText('Не звʼязано з товаром')).toBeTruthy();
    const row = screen.getAllByRole('row')[1];
    expect(plain(row?.textContent ?? null)).toContain('330,00 USD330,00 USD');
    expect(within(row as HTMLElement).getAllByRole('cell')).toHaveLength(5);
    expect(screen.getByRole('img', { name: 'Динаміка продажів, шт.: Ручка А (шт.)' })).toBeTruthy();
  });
});
