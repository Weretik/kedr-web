import { formatQuantity, totalQuantity } from '@admin/warehouses/model';
import { Box, Stack, Typography } from '@mui/material';

import type { WarehouseQuantity } from '@admin/warehouses/model';

function StockLine({
  name,
  quantity,
  strong = false,
}: {
  name: string;
  quantity: number;
  strong?: boolean;
}) {
  return (
    <Stack
      component="li"
      direction="row"
      spacing={2}
      sx={{
        // The colour goes after the width: the `borderTop` shorthand resets it.
        borderTop: strong ? 2 : 1,
        borderColor: 'divider',
        justifyContent: 'space-between',
        py: 1,
        '&:first-of-type': { borderTop: 0 },
      }}
    >
      <Typography
        sx={{ fontWeight: strong ? 700 : 400, minWidth: 0, overflowWrap: 'anywhere' }}
        variant="body2"
      >
        {name}
      </Typography>
      <Typography
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
        variant="body2"
      >
        {formatQuantity(quantity)}
      </Typography>
    </Stack>
  );
}

/** «Новый-Склад 96» line by line with «Разом» under them: the short look from the product list. */
export function StockLineList({ warehouses }: { warehouses: readonly WarehouseQuantity[] }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0 }}>
      {warehouses.map(({ warehouseId, warehouseName, quantity }) => (
        <StockLine key={warehouseId} name={warehouseName} quantity={quantity} />
      ))}
      <StockLine name="Разом" quantity={totalQuantity(warehouses)} strong />
    </Box>
  );
}
