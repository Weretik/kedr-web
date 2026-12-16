import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesByMonthPage } from './sales-by-month-page';

const api = vi.hoisted(() => ({ sales: vi.fn(), buyers: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesByMonthQuery: api.sales,
  useGetSalesBuyersQuery: api.buyers,
}));

vi.mock('@mui/x-charts/BarChart', () => ({ BarChart: () => null }));

describe('SalesByMonthPage', () => {
  beforeEach(() => {
    api.buyers.mockReset().mockReturnValue({ data: [], isFetching: false });
    api.sales.mockReset();
  });

  it('asks for the first page of every product and buyer', () => {
    api.sales.mockReturnValue({
      data: {
        months: ['2026-11-01'],
        products: [],
        page: 1,
        pageSize: 50,
        totalProducts: 0,
        monthTotals: [],
      },
      isError: false,
      isFetching: false,
    });

    render(<SalesByMonthPage />);

    expect(api.sales).toHaveBeenLastCalledWith({
      product: '',
      buyerKey: '',
      page: 1,
      pageSize: 50,
    });
    expect(screen.getByText('За цим фільтром продажів немає.')).toBeTruthy();
  });

  it('asks for the first upload while no month is stored', () => {
    api.sales.mockReturnValue({
      data: { months: [], products: [], page: 1, pageSize: 50, totalProducts: 0, monthTotals: [] },
      isError: false,
      isFetching: false,
    });

    render(<SalesByMonthPage />);

    expect(screen.getByText(/Ще немає жодного місяця/)).toBeTruthy();
  });

  it('draws the turnover of every filtered product by month', () => {
    api.sales.mockReturnValue({
      data: {
        months: ['2026-11-01'],
        products: [],
        page: 1,
        pageSize: 50,
        totalProducts: 0,
        monthTotals: [
          { month: '2026-11-01', quantity: 2, turnover: [{ currency: 'UAH', amount: 50 }] },
        ],
      },
      isError: false,
      isFetching: false,
    });

    render(<SalesByMonthPage />);

    expect(screen.getByText('Оборот по місяцях')).toBeTruthy();
    expect(screen.getByRole('figure', { name: 'Оборот по місяцях, грн' })).toBeTruthy();
  });
});
