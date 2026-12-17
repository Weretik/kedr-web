import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesAbcPage } from './sales-abc-page';
import { answer, stockMonths } from '../../testing/stock-fixtures';

import type { SalesAbcFilter, StockAbcFilter } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  months: vi.fn(),
  abc: vi.fn(),
  item: vi.fn(),
  stockMonths: vi.fn(),
  matrix: vi.fn(),
  product: vi.fn(),
  groups: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesAbcQuery: api.abc,
  useGetSalesDeviationItemQuery: api.item,
  useGetStockMonthsQuery: api.stockMonths,
  useGetStockAbcQuery: api.matrix,
  useGetStockProductQuery: api.product,
  useGetStockGroupsQuery: api.groups,
}));
vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));
vi.mock('@mui/x-charts/BarChart', () => ({ BarPlot: () => null, BarChart: () => null }));
vi.mock('@mui/x-charts/LineChart', () => ({ LinePlot: () => null }));
vi.mock('@mui/x-charts/ChartsYAxis', () => ({ ChartsYAxis: () => null }));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({ ChartsReferenceLine: () => null }));
vi.mock('@mui/x-charts/PieChart', () => ({ PieChart: () => null }));

const month = (value: string, isWholeMonth = true) => ({
  month: value,
  periodFrom: value,
  periodTo: value,
  isWholeMonth,
  sourceName: 'f.xlsx',
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 1,
});

const row = {
  rank: 1,
  key: 'apecs',
  name: 'Ручка дверна Apecs',
  code: '27211',
  class: 'A',
  turnover: 9672,
  share: 6.8,
  cumulativeShare: 6.8,
  lastYearClass: 'B',
};

const report = (filter: SalesAbcFilter) => ({
  from: filter.from,
  to: filter.to,
  subject: filter.subject,
  hasLastYear: true,
  turnover: 512340,
  lastYearTurnover: 480000,
  classes: [
    { class: 'A', count: 96, turnover: 410000, share: 80 },
    { class: 'B', count: 182, turnover: 76800, share: 15 },
    { class: 'C', count: 844, turnover: 25540, share: 5 },
  ],
  pareto: [{ rank: 1, cumulativeShare: 6.8 }],
  concentration:
    filter.subject === 'buyers'
      ? {
          top10Share: 46,
          next40Share: 30,
          restShare: 24,
          restCount: 512,
          lastYearTop10Share: 39,
          topBuyers: [],
        }
      : null,
  items: [row],
  page: 1,
  pageSize: 50,
  total: 96,
});

const show = (address = '/reports/abc') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <SalesAbcPage />
    </MemoryRouter>,
  );

describe('SalesAbcPage', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({
      data: [
        month('2025-11-01'),
        month('2026-01-01'),
        month('2026-11-01'),
        month('2026-12-01', false),
      ],
      isLoading: false,
      isError: false,
    });
    api.abc
      .mockReset()
      .mockImplementation((filter: SalesAbcFilter, options: { skip: boolean }) =>
        options.skip
          ? { isError: false, isFetching: false }
          : { data: report(filter), isError: false, isFetching: false },
      );
    api.item.mockReset().mockReturnValue({ isError: false });
  });

  it('asks the A class of products from January to the newest whole month (SC-13)', () => {
    show();

    expect(api.abc).toHaveBeenLastCalledWith(
      {
        from: '2026-01-01',
        to: '2026-11-01',
        subject: 'products',
        class: 'A',
        search: '',
        page: 1,
        pageSize: 50,
      },
      { skip: false },
    );
    expect(screen.getByText('Клас A за 2026: 96 товарів')).toBeTruthy();
    expect(screen.getByText('B → A')).toBeTruthy();
    expect(screen.queryByText('Залежність від великих покупців')).toBeNull();
  });

  it('shows the dependence on big buyers for buyers only (SC-13)', () => {
    show('/reports/abc?period=year&year=2026&from=2026-01-01&to=2026-11-01');

    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));
    expect(api.abc).toHaveBeenLastCalledWith(
      expect.objectContaining({ subject: 'buyers', class: 'A' }),
      { skip: false },
    );
    expect(screen.getByText('Залежність від великих покупців')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Товари' }));
    expect(screen.queryByText('Залежність від великих покупців')).toBeNull();
  });

  it('filters the table by the chosen class card', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: /Середні/ }));

    expect(api.abc).toHaveBeenLastCalledWith(expect.objectContaining({ class: 'B', page: 1 }), {
      skip: false,
    });
  });

  it('takes the period from the address', () => {
    show('/reports/abc?period=month&month=2025-11-01');

    expect(api.abc).toHaveBeenLastCalledWith(
      expect.objectContaining({ from: '2025-11-01', to: '2025-11-01' }),
      { skip: false },
    );
  });

  it('switches to a month with the shared period bar (R-18)', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'За місяць' }));

    expect(api.abc).toHaveBeenLastCalledWith(
      expect.objectContaining({ from: '2026-11-01', to: '2026-11-01', page: 1 }),
      { skip: false },
    );
    expect(screen.getByText('Клас A за листопад: 96 товарів')).toBeTruthy();
  });

  it('keeps «ABC | Товари: важливість × стабільність» first in the one panel (owner 2026-12-17)', () => {
    show();

    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    const views = within(panel).getByRole('group', { name: 'Вид' });
    expect(panel.firstElementChild).toBe(views);
    expect(within(panel).getByRole('button', { name: 'За місяць' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: 'ABC і великі покупці' }).parentElement?.contains(views),
    ).toBe(false);
  });

  it('shows the error with «Повторити»', () => {
    const refetch = vi.fn();
    api.abc.mockReturnValue({
      isError: true,
      error: { code: 'NotFound' },
      isFetching: false,
      refetch,
    });

    show();

    expect(screen.getByText('За цей період ще нічого не завантажено.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });

  it('shows «Товари: важливість × стабільність» and chooses a cell (SC-25)', () => {
    api.stockMonths.mockReturnValue(answer(stockMonths));
    api.product.mockReturnValue({ isError: false });
    api.groups.mockReturnValue(answer(['KEDR Ручки', 'KEDR Петлі']));
    api.matrix.mockImplementation((filter: StockAbcFilter, options: { skip: boolean }) =>
      options.skip
        ? { isError: false }
        : answer({
            from: '2024-12-01',
            to: '2026-11-01',
            cells: [{ class: 'A', stability: 'even', count: 220, share: 58 }],
            items: [],
            page: 1,
            pageSize: 50,
            total: 220,
          }),
    );

    show('/reports/abc?view=matrix');

    expect(api.abc).toHaveBeenCalledTimes(0);
    expect(screen.getByText('A · рівно: 220 товарів · грудень 2024 – листопад 2026')).toBeTruthy();
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).queryByRole('searchbox')).toBeNull();
    expect(screen.getByRole('searchbox', { name: 'Пошук' })).toBeTruthy();
    expect(panel.firstElementChild).toBe(within(panel).getByRole('group', { name: 'Вид' }));
    expect(screen.getByText('Дані за 24 місяці: грудень 2024 – листопад 2026.')).toBeTruthy();
    fireEvent.mouseDown(within(panel).getByRole('combobox', { name: 'Група' }));
    fireEvent.click(within(screen.getByRole('listbox')).getByText('Петлі'));
    expect(api.matrix).toHaveBeenLastCalledWith(
      expect.objectContaining({ group: 'KEDR Петлі', page: 1 }),
      { skip: false },
    );
    fireEvent.click(screen.getByRole('button', { name: 'C · рідко: 0' }));
    expect(api.matrix).toHaveBeenLastCalledWith(
      expect.objectContaining({ class: 'C', stability: 'rare', page: 1 }),
      { skip: false },
    );
  });
});
