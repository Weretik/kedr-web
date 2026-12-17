import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockSlowPage } from './stock-slow-page';
import { amount, answer, stockMonths } from '../../testing/stock-fixtures';

import type { StockSlow, StockSlowFilter } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  months: vi.fn(),
  groups: vi.fn(),
  slow: vi.fn(),
  product: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockSlowQuery: api.slow,
  useGetStockProductQuery: api.product,
}));
vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));

const report = (filter: StockSlowFilter): StockSlow => ({
  month: filter.month,
  noSales3: amount(30),
  noSales6: amount(20),
  noSales12: amount(10),
  overYear: amount(5),
  trend: [{ month: filter.month, dollars: 33_000, count: 30 }],
  usualDollars: 30_000,
  items: [
    {
      code: '7319',
      name: 'Циліндр GWK 70',
      group: 'KEDR Циліндри',
      stock: 40,
      dollars: 2100,
      lastSale: '2026-02-01',
      monthsWithoutSales: 9,
      sales: [1, 0],
      lastBatch: null,
      incomingWithoutSales: false,
      average: 0.5,
      median: 0.5,
      coverMonths: null,
    },
  ],
  page: filter.page,
  pageSize: filter.pageSize,
  total: 1,
});

const show = (address = '/reports/stock/slow') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <StockSlowPage />
    </MemoryRouter>,
  );

describe('StockSlowPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer(['KEDR Циліндри']));
    api.product.mockReset().mockReturnValue({ isError: false });
    api.slow
      .mockReset()
      .mockImplementation((filter: StockSlowFilter, options: { skip: boolean }) =>
        options.skip ? { isError: false } : answer(report(filter)),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('asks the products without sales 3+ months of the newest whole month (SC-19)', () => {
    show();
    expect(api.slow).toHaveBeenLastCalledWith(
      {
        month: '2026-11-01',
        group: '',
        search: '',
        page: 1,
        pageSize: 50,
        mode: 'noSales',
        minMonths: '3',
      },
      { skip: false },
    );
    expect(screen.getByText('Без продажів 3+ міс · на кінець листопада 2026')).toBeTruthy();
  });

  it('filters the table by the chosen card', () => {
    show();
    fireEvent.click(screen.getByText('Запас більше року'));
    expect(api.slow).toHaveBeenLastCalledWith(
      expect.objectContaining({ mode: 'overYear', minMonths: '3', page: 1 }),
      { skip: false },
    );
  });

  it('opens the product panel from a row (R-34)', () => {
    show();
    fireEvent.click(screen.getByText('Циліндр GWK 70'));
    expect(api.product).toHaveBeenLastCalledWith(
      { code: '7319', month: '2026-11-01' },
      { skip: false },
    );
  });
});
