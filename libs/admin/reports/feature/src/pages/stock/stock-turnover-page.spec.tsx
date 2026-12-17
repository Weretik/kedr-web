import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockTurnoverPage } from './stock-turnover-page';
import { answer, stockMonths } from '../../testing/stock-fixtures';

const api = vi.hoisted(() => ({ months: vi.fn(), groups: vi.fn(), turnover: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockTurnoverQuery: api.turnover,
}));

describe('StockTurnoverPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer([]));
    api.turnover
      .mockReset()
      .mockImplementation((filter: { month: string }, options: { skip: boolean }) =>
        options.skip
          ? { isError: false }
          : answer({
              month: filter.month,
              store: { days: 21, stockDollars: 335_000, salesPerMonth: 465_000 },
              from: '2025-12-01',
              longGroups: { count: 0, dollars: 0 },
              slowest: null,
              groups: [],
              page: 1,
              pageSize: 100,
              total: 0,
            }),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('names the month in every block title (R-32)', () => {
    render(
      <MemoryRouter initialEntries={['/reports/stock/turnover']}>
        <StockTurnoverPage />
      </MemoryRouter>,
    );
    expect(screen.getByText('Групи · на кінець листопада 2026')).toBeTruthy();
    expect(screen.getByText('21 день')).toBeTruthy();
  });
});
