import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesDeviationsPage } from './sales-deviations-page';

const api = vi.hoisted(() => ({ months: vi.fn(), deviations: vi.fn(), sales: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesDeviationsQuery: api.deviations,
  useGetSalesByMonthQuery: api.sales,
}));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: ({ children }: { children?: unknown }) => <div>{children as never}</div>,
}));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: ({ label }: { label: string }) => <span>{label}</span>,
}));

const month = (value: string) => ({
  month: value,
  periodFrom: value,
  periodTo: value,
  isWholeMonth: true,
  sourceName: 'x.xlsx',
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 1,
});

const report = {
  month: '2026-11-01',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-09-01', '2026-10-01'],
  threshold: 30,
  measure: 'quantity',
  sagging: [
    {
      productKey: 'ручка',
      productName: 'Ручка А',
      productCode: '101',
      currency: null,
      usual: 100,
      current: 40,
      difference: -60,
      differencePercent: -60,
      monthsSold: 2,
    },
  ],
  overNorm: [],
  rare: [],
  rareTotal: 0,
};

describe('SalesDeviationsPage', () => {
  beforeEach(() => {
    api.months
      .mockReset()
      .mockReturnValue({ data: [month('2026-10-01'), month('2026-11-01')], isError: false });
    api.deviations.mockReset().mockReturnValue({ data: report, isError: false });
    api.sales.mockReset().mockReturnValue({
      data: {
        months: ['2026-10-01', '2026-11-01'],
        products: [
          {
            productKey: 'ручка',
            productName: 'Ручка А',
            productCode: '101',
            months: [{ month: '2026-11-01', quantity: 40, turnover: [] }],
            totalQuantity: 40,
            totalTurnover: [],
          },
        ],
        page: 1,
        pageSize: 50,
        totalProducts: 1,
        monthTotals: [],
      },
      isError: false,
    });
  });

  it('asks for the newest month with 30 % and shows the sections', () => {
    render(<SalesDeviationsPage />);

    expect(api.deviations).toHaveBeenLastCalledWith(
      { month: '2026-11-01', threshold: 30, measure: 'quantity' },
      { skip: false },
    );
    expect(screen.getByText('Провисання: 1')).toBeTruthy();
    expect(screen.getByText('Понаднормових продажів немає.')).toBeTruthy();
  });

  it('explains a threshold out of range and does not ask the server for it', () => {
    render(<SalesDeviationsPage />);

    fireEvent.change(screen.getByLabelText('Поріг, %'), { target: { value: '2' } });

    expect(screen.getByText('Поріг — від 5 до 300 %.')).toBeTruthy();
  });

  it('switches to turnover', () => {
    render(<SalesDeviationsPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Оборот' }));

    expect(api.deviations).toHaveBeenLastCalledWith(
      expect.objectContaining({ measure: 'turnover' }),
      { skip: false },
    );
  });

  it('opens the month chart of a product with the usual line', () => {
    render(<SalesDeviationsPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Графік «Ручка А»' }));

    expect(api.sales).toHaveBeenLastCalledWith(
      { product: 'Ручка А', buyerKey: '', page: 1, pageSize: 50 },
      { skip: false },
    );
    expect(screen.getByRole('dialog', { name: 'Продажі по місяцях' })).toBeTruthy();
    expect(screen.getByText(/Зазвичай: 100/)).toBeTruthy();
  });
});
