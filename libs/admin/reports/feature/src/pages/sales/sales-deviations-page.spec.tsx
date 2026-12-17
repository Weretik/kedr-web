import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesDeviationsPage } from './sales-deviations-page';

const api = vi.hoisted(() => ({ months: vi.fn(), deviations: vi.fn(), item: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesDeviationsQuery: api.deviations,
  useGetSalesDeviationItemQuery: api.item,
}));

vi.mock('@mui/x-charts/BarChart', () => ({ BarChart: () => <div data-testid="bar-chart" /> }));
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

const row = (key: string, name: string) => ({
  key,
  name,
  code: '101',
  currency: 'USD',
  usual: 100,
  current: 40,
  difference: -60,
  differencePercent: -60,
  monthsSold: 2,
  stockOut: false,
  mean: 90,
});

const report = (subject: string) => ({
  month: '2026-11-01',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-09-01', '2026-10-01'],
  threshold: 30,
  measure: 'turnover',
  subject,
  base: 'usual',
  sagging: [subject === 'products' ? row('ручка', 'Ручка А') : row('маг', 'Магазин Б')],
  overNorm: [],
  rare: [],
  rareTotal: 0,
});

const item = {
  key: 'ручка',
  name: 'Ручка А',
  code: '101',
  subject: 'products',
  measure: 'turnover',
  base: 'usual',
  month: '2026-11-01',
  isWholeMonth: true,
  usual: 100,
  current: 40,
  difference: -60,
  differencePercent: -60,
  usualWholeMonth: 100,
  mean: 100,
  meanWholeMonth: 100,
  months: [{ month: '2026-11-01', amount: 40, wholeMonthAmount: 40, isWholeMonth: true }],
  parts: [{ key: 'маг', name: 'Магазин Б', usual: 60, current: 0, difference: -60 }],
  othersCount: 0,
  othersDifference: 0,
};

const show = (address = '/reports/sales-deviations') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <SalesDeviationsPage />
    </MemoryRouter>,
  );

describe('SalesDeviationsPage', () => {
  beforeEach(() => {
    api.months
      .mockReset()
      .mockReturnValue({ data: [month('2026-10-01'), month('2026-11-01')], isError: false });
    api.deviations.mockReset().mockImplementation((filter: { subject: string }) => ({
      data: report(filter.subject),
      isError: false,
      isFetching: false,
      refetch: vi.fn(),
    }));
    api.item.mockReset().mockReturnValue({ data: item, isError: false });
  });

  it('asks for products and buyers of the newest month in dollars and shows both columns', () => {
    show();

    const filter = { month: '2026-11-01', threshold: 30, measure: 'turnover', base: 'usual' };
    expect(api.deviations).toHaveBeenCalledWith(
      { ...filter, subject: 'products' },
      { skip: false },
    );
    expect(api.deviations).toHaveBeenCalledWith({ ...filter, subject: 'buyers' }, { skip: false });
    expect(screen.getByText('Товари: 1')).toBeTruthy();
    expect(screen.getByText('Покупці: 1')).toBeTruthy();
    expect(screen.getByText('Магазин Б')).toBeTruthy();
  });

  it('reads the month, base and measure from the address', () => {
    show('/reports/sales-deviations?month=2026-10-01&base=lastYear&measure=quantity');

    expect(api.deviations).toHaveBeenCalledWith(
      {
        month: '2026-10-01',
        threshold: 30,
        measure: 'quantity',
        base: 'lastYear',
        subject: 'products',
      },
      { skip: false },
    );
  });

  it('explains a threshold out of range', () => {
    show();

    fireEvent.change(screen.getByLabelText('Поріг'), { target: { value: '2' } });

    expect(screen.getByText('Поріг — від 5 до 300 %.')).toBeTruthy();
  });

  it('searches each column by name or code', () => {
    show();

    const [products] = screen.getAllByLabelText('Пошук');
    fireEvent.change(products!, { target: { value: 'замок' } });

    expect(screen.queryByText('Ручка А')).toBeNull();
    expect(screen.getByText('Нічого не знайдено.')).toBeTruthy();
    expect(screen.getByText('Магазин Б')).toBeTruthy();
  });

  it('switches to the tab «Понаднорма»', () => {
    show();

    fireEvent.click(screen.getByRole('tab', { name: /Понаднорма/ }));

    expect(screen.getAllByText('Понаднорми немає.')).toHaveLength(2);
  });

  it('opens the panel «Графік» with who took less', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Графік «Ручка А»' }));

    expect(api.item).toHaveBeenLastCalledWith(
      {
        month: '2026-11-01',
        key: 'ручка',
        subject: 'products',
        measure: 'turnover',
        base: 'usual',
      },
      { skip: false },
    );
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText('Хто взяв менше')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Усі продажі товару' }).getAttribute('href')).toBe(
      '/reports/sales-by-month?product=%D0%A0%D1%83%D1%87%D0%BA%D0%B0%20%D0%90',
    );
  });
});
