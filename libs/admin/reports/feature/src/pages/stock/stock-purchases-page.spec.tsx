import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockPurchasesPage } from './stock-purchases-page';
import { amount, answer, stockMonths } from '../../testing/stock-fixtures';

import type { StockPurchases, StockPurchasesFilter } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  months: vi.fn(),
  groups: vi.fn(),
  list: vi.fn(),
  product: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockPurchasesQuery: api.list,
  useGetStockProductQuery: api.product,
}));

const product = { code: '7319', name: 'Циліндр GWK 70', group: null };
const report = (filter: StockPurchasesFilter): StockPurchases => {
  const base = {
    month: filter.month,
    from: '2026-01-01',
    windowMonths: ['2026-01-01'],
    over: amount(3),
    under: amount(2),
    toOrder: amount(1),
    page: 1,
    pageSize: 50,
    total: 1,
  };
  if (filter.kind === 'under')
    return {
      ...base,
      kind: 'under',
      items: [
        {
          ...product,
          zeroMonths: ['2026-04-01'],
          endStocks: [5, 0],
          average: 12,
          median: 12,
          lostQuantity: 30,
          lostDollars: 300,
          keepMinimum: 24,
        },
      ],
    };
  return { ...base, kind: 'toOrder', items: [] };
};

const show = (address = '/reports/stock/purchases?kind=under') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <StockPurchasesPage />
    </MemoryRouter>,
  );

describe('StockPurchasesPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer([]));
    api.product.mockReset().mockReturnValue({ isError: false });
    api.list
      .mockReset()
      .mockImplementation((filter: StockPurchasesFilter, options: { skip: boolean }) =>
        options.skip ? { isError: false } : answer(report(filter)),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('opens the tab from the address and names its period (SC-20)', () => {
    show();
    expect(api.list).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: 'under', month: '2026-11-01' }),
      { skip: false },
    );
    expect(screen.getByText('Не докупили · січень 2026 – листопад 2026')).toBeTruthy();
    expect(screen.getByText(/тримати мінімум 24/)).toBeTruthy();
  });

  it('switches the tab by its card', () => {
    show();
    fireEvent.click(screen.getByText('Під замовлення'));
    expect(api.list).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: 'toOrder', page: 1 }),
      {
        skip: false,
      },
    );
  });
});
