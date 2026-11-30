import { inCurrencyLabel } from '@admin/shared/money';
import { Link, Stack } from '@mui/material';

import type { LinkedOrder } from '@admin/orders/model';

/** The other orders of the same checkout, as links: «SO-13 · у доларах». */
export function LinkedOrderLinks({ orders }: { orders: readonly LinkedOrder[] }) {
  return (
    <Stack component="span" spacing={0.5}>
      {orders.map((order) => (
        <Link href={`/orders/${order.orderId}`} key={order.orderId} underline="hover">
          {`${order.orderNumber} · ${inCurrencyLabel(order.currency).toLowerCase()}`}
        </Link>
      ))}
    </Stack>
  );
}
