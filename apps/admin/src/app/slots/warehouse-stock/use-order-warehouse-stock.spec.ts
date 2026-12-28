import { useGetProductWarehouseStocksQuery } from '@admin/warehouses/data-access';
import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useOrderWarehouseStock } from './use-order-warehouse-stock';

vi.mock('@admin/warehouses/data-access', () => ({ useGetProductWarehouseStocksQuery: vi.fn() }));

const query = vi.mocked(useGetProductWarehouseStocksQuery);
const answer = (change: object) =>
  query.mockReturnValue(change as unknown as ReturnType<typeof useGetProductWarehouseStocksQuery>);

describe('useOrderWarehouseStock', () => {
  beforeEach(() => query.mockReset());

  it('asks once for all products of the set and answers by product', () => {
    answer({
      data: {
        syncedAt: '2026-12-28T11:00:00Z',
        items: [
          {
            productId: 57,
            warehouses: [{ warehouseId: '3', warehouseName: 'Новый-Склад', quantity: 96 }],
          },
        ],
      },
      isError: false,
    });
    const { result } = renderHook(() => useOrderWarehouseStock(['60', '57', '60']));

    expect(query).toHaveBeenCalledWith([57, 60], { skip: false });
    expect(result.current.byProduct.get('57')).toEqual([
      { id: '3', name: 'Новый-Склад', quantity: 96 },
    ]);
    expect(result.current.failed).toBe(false);
  });

  it('asks nothing for an empty set', () => {
    answer({ isError: false });
    renderHook(() => useOrderWarehouseStock([]));

    expect(query).toHaveBeenCalledWith([], { skip: true });
  });
});
