import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockDiscrepanciesPage } from './stock-discrepancies-page';
import { amount, answer, stockMonths } from '../../testing/stock-fixtures';

import type { StockDiscrepanciesFilter } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  months: vi.fn(),
  groups: vi.fn(),
  list: vi.fn(),
  product: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockDiscrepanciesQuery: api.list,
  useGetStockProductQuery: api.product,
}));
vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));

describe('StockDiscrepanciesPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer(['KEDR Циліндри']));
    api.product.mockReset().mockReturnValue({ isError: false });
    api.list
      .mockReset()
      .mockImplementation((filter: StockDiscrepanciesFilter, options: { skip: boolean }) =>
        options.skip
          ? { isError: false }
          : answer({
              from: '2026-01-01',
              to: filter.month,
              more: amount(3),
              less: amount(2),
              peak: null,
              byMonth: [],
              items: [],
              page: 1,
              pageSize: 50,
              total: 0,
            }),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('compares January to the chosen month and switches the direction (SC-22)', () => {
    render(
      <MemoryRouter initialEntries={['/reports/stock/discrepancies']}>
        <StockDiscrepanciesPage />
      </MemoryRouter>,
    );
    expect(screen.getByText('Розхід більший за продаж · січень 2026 – листопад 2026')).toBeTruthy();
    expect(screen.queryByLabelText('Група')).toBeNull();
    fireEvent.click(screen.getByText('Продано більше, ніж розхід'));
    expect(api.list).toHaveBeenLastCalledWith(
      expect.objectContaining({ direction: 'less', page: 1 }),
      { skip: false },
    );
  });
});
