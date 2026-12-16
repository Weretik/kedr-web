import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesByMonthPage } from './sales-by-month-page';

const api = vi.hoisted(() => ({ sales: vi.fn(), buyers: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesByMonthQuery: api.sales,
  useGetSalesBuyersQuery: api.buyers,
}));

describe('SalesByMonthPage', () => {
  beforeEach(() => {
    api.buyers.mockReset().mockReturnValue({ data: [], isFetching: false });
    api.sales.mockReset();
  });

  it('asks for the first page of every product and buyer', () => {
    api.sales.mockReturnValue({
      data: { months: ['2026-11-01'], products: [], page: 1, pageSize: 50, totalProducts: 0 },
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
      data: { months: [], products: [], page: 1, pageSize: 50, totalProducts: 0 },
      isError: false,
      isFetching: false,
    });

    render(<SalesByMonthPage />);

    expect(screen.getByText(/Ще немає жодного місяця/)).toBeTruthy();
  });
});
