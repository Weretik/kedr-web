import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesByMonthPage } from './sales-by-month-page';

const show = (address = '/reports/sales-by-month') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <SalesByMonthPage />
    </MemoryRouter>,
  );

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

    show();

    expect(api.sales).toHaveBeenLastCalledWith({
      product: '',
      buyerKey: '',
      page: 1,
      pageSize: 50,
    });
    expect(screen.getByText('За цим фільтром продажів немає.')).toBeTruthy();
  });

  it('takes the product search from the address («Усі продажі товару»)', () => {
    api.sales.mockReturnValue({
      data: { months: [], products: [], page: 1, pageSize: 50, totalProducts: 0, monthTotals: [] },
      isError: false,
      isFetching: false,
    });

    show('/reports/sales-by-month?product=Ручка');

    expect(api.sales).toHaveBeenLastCalledWith(expect.objectContaining({ product: 'Ручка' }));
  });

  it('asks for the first upload while no month is stored', () => {
    api.sales.mockReturnValue({
      data: { months: [], products: [], page: 1, pageSize: 50, totalProducts: 0, monthTotals: [] },
      isError: false,
      isFetching: false,
    });

    show();

    expect(screen.getByText(/Ще немає жодного місяця/)).toBeTruthy();
  });

  it('draws only the dollar turnover by month', () => {
    api.sales.mockReturnValue({
      data: {
        months: ['2026-11-01'],
        products: [],
        page: 1,
        pageSize: 50,
        totalProducts: 0,
        monthTotals: [
          { month: '2026-11-01', quantity: 2, turnover: [{ currency: 'USD', amount: 50 }] },
        ],
      },
      isError: false,
      isFetching: false,
    });

    show();

    expect(screen.getByText('Оборот по місяцях')).toBeTruthy();
    expect(screen.getByRole('figure', { name: 'Оборот по місяцях, $' })).toBeTruthy();
  });
});
