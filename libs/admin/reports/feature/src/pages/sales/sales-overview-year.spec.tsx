import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesOverviewPage } from './sales-overview-page';

const api = vi.hoisted(() => ({ months: vi.fn(), yoy: vi.fn(), item: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesOverviewQuery: vi.fn(() => ({ isError: false, isFetching: false })),
  useGetSalesYearOverYearQuery: api.yoy,
  useGetSalesDeviationItemQuery: api.item,
}));

const month = (value: string) => ({ month: value, isWholeMonth: true });
const row = {
  key: 'р',
  name: 'Ручка А',
  code: null,
  base: 100,
  current: 150,
  difference: 50,
  percent: 50,
  months: [
    { month: '2026-10-01', base: 50, current: 150 },
    { month: '2026-11-01', base: 50, current: 0 },
  ],
};
const group = { count: 1, difference: 50 };
const answer = {
  period: {
    from: '2026-01-01',
    to: '2026-11-01',
    baseFrom: '2025-01-01',
    baseTo: '2025-11-01',
    hasLastYear: true,
    runningUntil: null,
  },
  subject: 'products',
  group: 'growth',
  turnover: { current: 512340, base: 468120, difference: 44220, percent: 9.4 },
  summary: { growth: group, decline: group, new: group },
  topGrowth: [row],
  topDecline: [],
  rows: [row],
  page: 1,
  pageSize: 50,
  total: 1,
};

const show = () =>
  render(
    <MemoryRouter initialEntries={['/reports/overview?view=year']}>
      <SalesOverviewPage />
    </MemoryRouter>,
  );
const lastFilter = () => api.yoy.mock.lastCall?.[0];

describe('SalesOverviewPage «Рік до року» (SC-11)', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({
      data: [month('2025-11-01'), month('2026-10-01'), month('2026-11-01')],
      isError: false,
      isLoading: false,
    });
    api.yoy.mockReset().mockReturnValue({ data: answer, isError: false, isFetching: false });
    api.item.mockReset().mockReturnValue({ isError: false });
  });

  it('asks year over year for January to the newest month, products, growth', () => {
    show();

    expect(lastFilter()).toEqual({
      from: '2026-01-01',
      to: '2026-11-01',
      subject: 'products',
      group: 'growth',
      search: '',
      page: 1,
      pageSize: 50,
    });
    expect(screen.getByText('Порівнюємо з січнем – листопадом 2025.')).toBeTruthy();
    expect(screen.getByText('Найбільше виросли, $')).toBeTruthy();
    expect(screen.getByText('Виросли за 2026: 1 товар')).toBeTruthy();
  });

  it('asks the decline group and the buyers', () => {
    show();

    fireEvent.click(screen.getByText('Впали'));
    expect(lastFilter()).toMatchObject({ group: 'decline', subject: 'products' });

    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));
    expect(lastFilter()).toMatchObject({ group: 'decline', subject: 'buyers', page: 1 });
  });

  it('opens «Графік» on the newest month the row sold in', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Графік «Ручка А»' }));

    expect(api.item).toHaveBeenLastCalledWith(
      {
        month: '2026-10-01',
        key: 'р',
        subject: 'products',
        measure: 'turnover',
        base: 'usual',
      },
      { skip: false },
    );
  });

  it('goes back to the month view', () => {
    show();

    fireEvent.click(screen.getAllByRole('button', { name: 'За місяць' })[0] as HTMLElement);

    expect(screen.queryByText('Найбільше виросли, $')).toBeNull();
  });
});
