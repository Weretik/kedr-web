import { Alert, Button, Skeleton, Stack, Typography } from '@mui/material';

import type { ProductWarehouseStocks, WarehouseQuantity } from '@admin/warehouses/model';
import type { ReactNode } from 'react';

interface WarehouseStockContentProps {
  /** The stock query of one product. */
  query: {
    data?: ProductWarehouseStocks;
    isError: boolean;
    isLoading: boolean;
    refetch: () => unknown;
  };
  children: (warehouses: readonly WarehouseQuantity[]) => ReactNode;
}

/** Loading, error, and «nothing anywhere» of one product's stock by warehouse; otherwise the children. */
export function WarehouseStockContent({ query, children }: WarehouseStockContentProps) {
  if (query.isLoading)
    return (
      <Stack aria-label="Завантажуємо залишки по складах…">
        <Skeleton variant="text" />
        <Skeleton variant="text" width="70%" />
      </Stack>
    );
  if (query.isError)
    return (
      <Alert
        action={<Button onClick={() => void query.refetch()}>Повторити</Button>}
        severity="error"
      >
        Не вдалося завантажити залишки.
      </Alert>
    );
  const warehouses = query.data?.items[0]?.warehouses ?? [];
  if (warehouses.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {query.data?.syncedAt
          ? 'На складах цього товару немає.'
          : 'Залишків по складах ще немає. Вони приходять з 1С.'}
      </Typography>
    );
  return children(warehouses);
}
