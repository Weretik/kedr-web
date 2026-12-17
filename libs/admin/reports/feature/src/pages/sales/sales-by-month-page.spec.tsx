import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesByMonthPage } from './sales-by-month-page';

const show = (address = '/reports/sales-by-month') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <SalesByMonthPage />
    </MemoryRouter>,
  );

const api = vi.hoisted(() => ({ sales: vi.fn(), buyers: vi.fn(), bar: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesByMonthQuery: api.sales,
  useGetSalesBuyersQuery: api.buyers,
}));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: (props: unknown) => {
    api.bar(props);
    return null;
  },
}));
vi.mock('@mui/x-charts/SparkLineChart', () => ({ SparkLineChart: () => null }));

const empty = {
  months: [],
  products: [],
  page: 1,
  pageSize: 50,
  totalProducts: 0,
  monthTotals: [],
};
const answer = (data: object) =>
  api.sales.mockReturnValue({ data: { ...empty, ...data }, isError: false, isFetching: false });

const usd = (amount: number) => [{ currency: 'USD', amount }];

describe('SalesByMonthPage', () => {
  beforeEach(() => {
    api.buyers.mockReset().mockReturnValue({ data: [], isFetching: false });
    api.sales.mockReset();
    api.bar.mockReset();
  });

  it('asks for the first page of every product and buyer', () => {
    answer({ months: ['2026-11-01'] });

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
    answer({});

    show('/reports/sales-by-month?product=Ручка');

    expect(api.sales).toHaveBeenLastCalledWith(expect.objectContaining({ product: 'Ручка' }));
  });

  it('asks for the first upload while no month is stored', () => {
    answer({});

    show();

    expect(screen.getByText(/Ще немає жодного місяця/)).toBeTruthy();
  });

  it('shows the newest year next to last year and only its months in the table', () => {
    answer({
      months: ['2025-11-01', '2026-10-01', '2026-11-01'],
      totalProducts: 1,
      monthTotals: [
        { month: '2025-11-01', quantity: 1, turnover: usd(40) },
        { month: '2026-11-01', quantity: 2, turnover: usd(50) },
      ],
      products: [
        {
          productKey: 'ручка',
          productName: 'Ручка А',
          productCode: '7',
          months: [{ month: '2026-11-01', quantity: 2, turnover: usd(50) }],
          totalQuantity: 2,
          totalTurnover: usd(50),
        },
      ],
    });

    show();

    expect(screen.getByText('Оборот по місяцях, $')).toBeTruthy();
    expect(api.bar).toHaveBeenLastCalledWith(
      expect.objectContaining({
        series: expect.arrayContaining([
          expect.objectContaining({ data: [null, 40], label: '2025' }),
          expect.objectContaining({ data: [0, 50], label: '2026' }),
        ]),
      }),
    );
    expect(screen.getByRole('columnheader', { name: 'лис' })).toBeTruthy();
    // Only 2026: Товар, Динаміка, жов, лис, Разом.
    expect(screen.getAllByRole('columnheader')).toHaveLength(5);
    expect(screen.getByText(/^1–1 /)).toBeTruthy();
  });

  it('switches to pieces and keeps the choice in the address', () => {
    answer({ months: ['2026-11-01'] });

    show('/reports/sales-by-month?measure=quantity');

    const measure = screen.getByRole('combobox', { name: 'Показувати' });
    expect(measure.textContent).toBe('Кількість, шт.');
    fireEvent.mouseDown(measure);
    fireEvent.click(within(screen.getByRole('listbox')).getByText('Оборот, $'));
    expect(screen.getByRole('combobox', { name: 'Показувати' }).textContent).toBe('Оборот, $');
  });
});
