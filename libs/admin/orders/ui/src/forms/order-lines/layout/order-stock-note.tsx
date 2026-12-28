import { OneCSyncNote } from '@admin/shared/ui';
import { Typography } from '@mui/material';

import type { OrderWarehouseStock } from '@admin/orders/model';

/** Beside «Товари»: how fresh the stock by warehouse is, or that it did not load. */
export function OrderStockNote({ stock }: { stock: OrderWarehouseStock }) {
  if (stock.failed)
    return (
      <Typography color="warning.main" sx={{ pt: 0.75, textAlign: 'right' }} variant="caption">
        Залишки по складах не завантажились
      </Typography>
    );
  return stock.syncedAt ? <OneCSyncNote label="Залишки з 1С" syncedAt={stock.syncedAt} /> : null;
}
