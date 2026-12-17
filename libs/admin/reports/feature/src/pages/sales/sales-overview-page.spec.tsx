import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesOverviewPage } from './sales-overview-page';

const api = vi.hoisted(() => ({ months: vi.fn(), overview: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesOverviewQuery: api.overview,
}));
vi.mock('@mui/x-charts/LineChart', () => ({ LineChart: () => <div data-testid="line-chart" /> }));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({ ChartsReferenceLine: () => null }));

const month = (value: string) => ({
  month: value,
  periodFrom: value,
  periodTo: value,
  isWholeMonth: true,
  sourceName: 'x.xlsx',
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 1,
});
const figure = (current: number, usual: number) => ({ current, usual, lastYear: null });
const driver = (key: string, name: string, difference: number) => ({
  key,
  name,
  code: null,
  base: 100,
  current: 100 + difference,
  difference,
});

const overview = {
  month: '2026-11-01',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-09-01', '2026-10-01'],
  lastYearMonth: null,
  base: 'usual',
  turnover: figure(41200, 40000),
  buyers: figure(30, 32),
  products: figure(120, 110),
  averageCheck: figure(1373, 1250),
  usualMonthTurnover: 40000,
  meanMonthTurnover: 40000,
  months: [
    { month: '2026-10-01', turnover: 40000, wholeMonthTurnover: 40000, isWholeMonth: true },
    { month: '2026-11-01', turnover: 41200, wholeMonthTurnover: 41200, isWholeMonth: true },
  ],
  productDrivers: { base: 0, current: 0, growth: [driver('р', 'Ручка А', 500)], decline: [] },
  buyerDrivers: { base: 0, current: 0, growth: [], decline: [driver('м', 'Магазин Б', -300)] },
  lostBuyers: [
    { key: 'x', name: 'Магазин Х', code: null, usual: 900, monthsBought: ['2026-09-01'] },
  ],
  lostBuyersTotal: 1,
  newBuyers: [],
  newBuyersTotal: 0,
};

const show = (address = '/reports/overview') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <SalesOverviewPage />
    </MemoryRouter>,
  );

describe('SalesOverviewPage', () => {
  beforeEach(() => {
    api.months
      .mockReset()
      .mockReturnValue({ data: [month('2026-10-01'), month('2026-11-01')], isError: false });
    api.overview.mockReset().mockReturnValue({ data: overview, isError: false, isFetching: false });
  });

  it('shows the newest month: figures, the chart, the main lines and who changed', () => {
    show();

    expect(api.overview).toHaveBeenLastCalledWith(
      { month: '2026-11-01', base: 'usual' },
      { skip: false },
    );
    expect(screen.getByText('Оборот, $')).toBeTruthy();
    expect(screen.getByTestId('line-chart')).toBeTruthy();
    expect(screen.getByText('Головне за місяць')).toBeTruthy();
    expect(screen.getByText('Ручка А')).toBeTruthy();
    expect(screen.getByText('Магазин Х')).toBeTruthy();
  });

  it('links «Перестали брати» and «Нові» to «Нові й втрачені» for the same month', () => {
    show();

    const links = screen.getAllByRole('link', { name: 'Усі →' });
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/reports/buyer-flow?period=month&month=2026-11-01&group=lost',
      '/reports/buyer-flow?period=month&month=2026-11-01&group=new',
    ]);
  });

  it('opens the newest month when the API lists months newest first', () => {
    api.months.mockReturnValue({
      data: [month('2026-11-01'), month('2026-10-01')],
      isError: false,
    });
    show();

    expect(api.overview).toHaveBeenLastCalledWith(
      { month: '2026-11-01', base: 'usual' },
      { skip: false },
    );
    expect(screen.getByRole('combobox', { name: 'Рік' }).textContent).toBe('2026');
  });

  it('switches the drivers to buyers', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));

    expect(screen.getByText('Магазин Б')).toBeTruthy();
  });

  it('goes to the previous month; there is no base switch, both bases are on the cards', () => {
    show('/reports/overview?base=lastYear');

    expect(screen.queryByRole('combobox', { name: 'Порівнювати з' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Попередній місяць' }));

    expect(api.overview).toHaveBeenLastCalledWith(
      { month: '2026-10-01', base: 'usual' },
      { skip: false },
    );
  });

  it('asks to upload the month when it is missing', () => {
    api.overview.mockReturnValue({
      error: { code: 'NotFound' },
      isError: true,
      isFetching: false,
      refetch: vi.fn(),
    });
    show();

    expect(screen.getByText('Цей місяць ще не завантажено.')).toBeTruthy();
  });
});
