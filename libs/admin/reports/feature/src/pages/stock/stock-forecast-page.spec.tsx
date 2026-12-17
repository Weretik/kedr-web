import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockForecastPage } from './stock-forecast-page';
import { answer, stockMonths } from '../../testing/stock-fixtures';

import type { StockForecast, StockForecastFilter } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  months: vi.fn(),
  groups: vi.fn(),
  list: vi.fn(),
  product: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockForecastQuery: api.list,
  useGetStockProductQuery: api.product,
}));
vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));

const report = (filter: StockForecastFilter): StockForecast => ({
  month: filter.month,
  basedFrom: '2025-12-01',
  basedTo: '2026-11-01',
  buy: { count: 40, quantity: 1200, dollars: 14_000 },
  seasonIndex: 0.97,
  nextIndexes: [0.83, 0.99],
  skipped: { toOrder: 15, slow: 165 },
  season: Array.from({ length: 12 }, () => 1),
  sales: [],
  items: [],
  page: 1,
  pageSize: 50,
  total: 0,
});

describe('StockForecastPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer([]));
    api.product.mockReset().mockReturnValue({ isError: false });
    api.list
      .mockReset()
      .mockImplementation((filter: StockForecastFilter, options: { skip: boolean }) =>
        options.skip ? { isError: false } : answer(report(filter)),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('asks the month after the chosen one and names it (SC-21)', () => {
    render(
      <MemoryRouter initialEntries={['/reports/stock/forecast']}>
        <StockForecastPage />
      </MemoryRouter>,
    );
    expect(api.list).toHaveBeenLastCalledWith(expect.objectContaining({ month: '2026-12-01' }), {
      skip: false,
    });
    expect(screen.getByText('Взяти до грудня')).toBeTruthy();
    expect(screen.getByText('Що взяти до грудня 2026')).toBeTruthy();
  });

  it('puts the season chart and the season in words side by side (owner 2026-12-17)', () => {
    render(
      <MemoryRouter initialEntries={['/reports/stock/forecast']}>
        <StockForecastPage />
      </MemoryRouter>,
    );
    const pair = screen.getByTestId('forecast-season-pair');
    expect(within(pair).getByText(/^Сезонність: оборот по місяцях/)).toBeTruthy();
    expect(within(pair).getByText('Сезон закупки · грудень – лютий')).toBeTruthy();
    expect(within(pair).getByText('на 3 % менше')).toBeTruthy();
  });
});
