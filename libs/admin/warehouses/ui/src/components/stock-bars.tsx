import { formatQuantity, totalQuantity } from '@admin/warehouses/model';
import { Box, Stack, Typography } from '@mui/material';

import type { WarehouseQuantity } from '@admin/warehouses/model';

const numbers = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** The total in large type, then each warehouse with a bar of its share of the total. */
export function StockBars({ warehouses }: { warehouses: readonly WarehouseQuantity[] }) {
  const total = totalQuantity(warehouses);
  return (
    <>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
        <Typography component="span" sx={numbers} variant="h4">
          {formatQuantity(total)}
        </Typography>
        <Typography color="text.secondary">шт. разом</Typography>
      </Stack>
      <Stack component="ul" spacing={1.75} sx={{ m: 0, p: 0 }}>
        {warehouses.map(({ warehouseId, warehouseName, quantity }) => (
          <Box component="li" key={warehouseId} sx={{ listStyle: 'none' }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: 'space-between', mb: 0.5, minWidth: 0 }}
            >
              <Typography sx={{ minWidth: 0, overflowWrap: 'anywhere' }} variant="body2">
                {warehouseName}
              </Typography>
              <Typography sx={{ ...numbers, fontWeight: 700 }} variant="body2">
                {formatQuantity(quantity)} шт.
              </Typography>
            </Stack>
            <Box
              aria-hidden="true"
              sx={{ bgcolor: 'background.default', borderRadius: '2px', height: 8 }}
            >
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  borderRadius: '2px',
                  height: 8,
                  maxWidth: '100%',
                  minWidth: 3,
                  width: `${total > 0 ? (Math.max(quantity, 0) / total) * 100 : 0}%`,
                }}
              />
            </Box>
          </Box>
        ))}
      </Stack>
    </>
  );
}
