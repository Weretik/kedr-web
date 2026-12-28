import { useGetProductWarehouseStocksQuery } from '@admin/warehouses/data-access';
import { useMemo } from 'react';

import type { OrderWarehouseStock } from '@admin/orders/model';

/** App slot: one request for the stock by warehouse of all products of an order set. */
export function useOrderWarehouseStock(productIds: readonly string[]): OrderWarehouseStock {
  const key = [...new Set(productIds)].sort().join(',');
  const ids = useMemo(() => (key ? key.split(',').map(Number) : []), [key]);
  const { data, isError } = useGetProductWarehouseStocksQuery(ids, { skip: ids.length === 0 });
  return useMemo(
    () => ({
      syncedAt: data?.syncedAt ?? null,
      failed: isError,
      byProduct: new Map(
        (data?.items ?? []).map(({ productId, warehouses }) => [
          String(productId),
          warehouses.map(({ warehouseId, warehouseName, quantity }) => ({
            id: warehouseId,
            name: warehouseName,
            quantity,
          })),
        ]),
      ),
    }),
    [data, isError],
  );
}
