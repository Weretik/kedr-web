import { useGetProductWarehouseStocksQuery } from '@admin/warehouses/data-access';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { WarehouseStockButton } from './warehouse-stock-button';
import { WarehouseStockCard } from './warehouse-stock-card';

vi.mock('@admin/warehouses/data-access', () => ({ useGetProductWarehouseStocksQuery: vi.fn() }));

const query = vi.mocked(useGetProductWarehouseStocksQuery);
const answer = (change: object) =>
  query.mockReturnValue({
    isError: false,
    isLoading: false,
    refetch: vi.fn(),
    ...change,
  } as unknown as ReturnType<typeof useGetProductWarehouseStocksQuery>);
const stocks = (warehouses: object[], syncedAt: string | null = '2026-12-28T11:00:00Z') => ({
  data: { syncedAt, items: [{ productId: 57, warehouses }] },
});
const main = { warehouseId: '3', warehouseName: 'Новый-Склад', quantity: 96 };

describe('product stock by warehouse', () => {
  beforeEach(() => query.mockReset());

  it('asks the server only after the click on the total', () => {
    answer(stocks([main]));
    render(<WarehouseStockButton productId={57} productName="Ручка" stock={96} />);
    expect(query).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Залишок 96, по складах: Ручка' }));

    expect(query).toHaveBeenCalledWith([57]);
    expect(screen.getByRole('dialog', { name: 'Залишок по складах' })).toBeTruthy();
    expect(screen.getByText('Новый-Склад')).toBeTruthy();
  });

  it('shows the warehouses that hold the product on its card', () => {
    answer(stocks([main]));
    render(<WarehouseStockCard productId={57} />);

    expect(screen.getByText('96 шт.')).toBeTruthy();
    expect(screen.getByText(/^Оновлено з 1С: /)).toBeTruthy();
  });

  it('tells «nowhere» from «1C has not sent it yet»', () => {
    answer(stocks([]));
    const { rerender } = render(<WarehouseStockCard productId={57} />);
    expect(screen.getByText('На складах цього товару немає.')).toBeTruthy();

    answer(stocks([], null));
    rerender(<WarehouseStockCard productId={57} />);
    expect(screen.getByText('Залишків по складах ще немає. Вони приходять з 1С.')).toBeTruthy();
  });

  it('offers a retry after a failed load', () => {
    const refetch = vi.fn();
    answer({ isError: true, refetch });
    render(<WarehouseStockCard productId={57} />);

    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });
});
