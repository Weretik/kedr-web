import { Box, Typography } from '@mui/material';

import type { LineWarehouse } from '@admin/orders/model';

const formatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 3 });

/** «Новый-Склад 96  Склад Космос 40» under the product: where the manager can take it from. */
export function OrderLineWarehouses({ warehouses }: { warehouses: readonly LineWarehouse[] }) {
  if (warehouses.length === 0) return null;
  return (
    <Box
      aria-label="Залишок по складах"
      component="ul"
      sx={{ columnGap: 2, display: 'flex', flexWrap: 'wrap', m: 0, mt: 0.75, p: 0, rowGap: 0.25 }}
    >
      {warehouses.map(({ id, name, quantity }) => (
        <Typography
          component="li"
          key={id}
          sx={{ fontVariantNumeric: 'tabular-nums', listStyle: 'none' }}
          variant="caption"
        >
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {name}
          </Box>{' '}
          <Box component="b" sx={{ whiteSpace: 'nowrap' }}>
            {formatter.format(quantity)}
          </Box>
        </Typography>
      ))}
    </Box>
  );
}
