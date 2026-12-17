import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { BuyerFlowPage } from './buyer-flow-page';

const api = vi.hoisted(() => ({ months: vi.fn(), flow: vi.fn(), item: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesBuyerFlowQuery: api.flow,
  useGetSalesDeviationItemQuery: api.item,
}));
vi.mock('@mui/x-charts/BarChart', () => ({ BarChart: () => <div data-testid="bar-chart" /> }));

const month = (value: string, isWholeMonth = true) => ({ month: value, isWholeMonth });
const group = (count: number, turnover: number) => ({ count, turnover, share: null });
const answer = {
  period: {
    from: '2026-11-01',
    to: '2026-11-01',
    baseFrom: '2025-11-01',
    baseTo: '2025-11-01',
    hasLastYear: true,
    runningUntil: null,
  },
  lostAfter: 3,
  group: 'lost',
  periodTurnover: 50000,
  summary: {
    new: group(4, 4100),
    returned: group(1, 800),
    lost: group(6, 9250),
    regular: { count: 30, turnover: 39000, share: 78 },
  },
  months: [{ month: '2026-11-01', new: 4, lost: 6 }],
  rows: [
    {
      key: 'н',
      name: 'ТОВ Новий Дім',
      code: null,
      firstMonth: '2024-02-01',
      lastMonth: '2026-07-01',
      lostMonth: '2026-10-01',
      turnover: 9250,
      monthsBought: 8,
      topProduct: 'Завіса',
    },
  ],
  page: 1,
  pageSize: 50,
  total: 6,
};

const show = (address = '/reports/buyer-flow') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <BuyerFlowPage />
    </MemoryRouter>,
  );
const lastFilter = () => api.flow.mock.lastCall?.[0];

describe('BuyerFlowPage (SC-12)', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({
      data: [month('2025-11-01'), month('2026-11-01'), month('2026-12-01', false)],
      isError: false,
      isLoading: false,
    });
    api.flow.mockReset().mockReturnValue({ data: answer, isError: false, isFetching: false });
    api.item.mockReset().mockReturnValue({ isError: false });
  });

  it('asks buyer flow for the current year by default, lost after 3 months, the lost group', () => {
    show();

    expect(lastFilter()).toEqual({
      from: '2026-01-01',
      to: '2026-11-01',
      lostAfter: 3,
      group: 'lost',
      search: '',
      page: 1,
      pageSize: 50,
    });
    expect(screen.getByText('Втрачені за 2026: 6 покупців')).toBeTruthy();
    expect(screen.getByText('Січень – листопад 2026')).toBeTruthy();
    expect(screen.getByTestId('bar-chart')).toBeTruthy();
  });

  it('refetches when «Втрачений, якщо не бере» changes', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Ще' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Втрачений, якщо не бере' }));
    fireEvent.click(screen.getByRole('option', { name: '6 міс.' }));

    expect(lastFilter()).toMatchObject({ lostAfter: 6, group: 'lost' });
  });

  it('opens the period and the card from the address of «Усі →»', () => {
    show('/reports/buyer-flow?period=year&year=2026&from=2026-01-01&to=2026-11-01&group=new');

    expect(lastFilter()).toMatchObject({ from: '2026-01-01', to: '2026-11-01', group: 'new' });
    fireEvent.click(screen.getByText('Постійні'));
    expect(lastFilter()).toMatchObject({ group: 'regular' });
  });

  it('opens the buyer chart on the month of the last purchase', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Графік «ТОВ Новий Дім»' }));

    expect(api.item).toHaveBeenLastCalledWith(
      { month: '2026-07-01', key: 'н', subject: 'buyers', measure: 'turnover', base: 'usual' },
      { skip: false },
    );
  });

  it('shows the error with «Повторити»', () => {
    const refetch = vi.fn();
    api.flow.mockReturnValue({ error: { code: 'NotFound' }, isError: true, refetch });
    show();

    expect(screen.getByText('За цей період ще нічого не завантажено.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });
});
