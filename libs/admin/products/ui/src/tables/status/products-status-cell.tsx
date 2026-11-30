import { StatusPill } from '@admin/shared/ui';
import { Box, Stack } from '@mui/material';

import type { AdminProductListItem } from '@admin/products/model';
import type { GridRenderCellParams } from '@mui/x-data-grid';

/**
 * One cell for availability, sale and novelty. Only what needs attention is marked:
 * «Немає» when out of stock (stock itself is shown in «Залишок»), «Акція», «Новинка».
 */
export function ProductsStatusCell({ row }: GridRenderCellParams<AdminProductListItem>) {
  if (row.inStock && !row.isSale && !row.isNew) {
    return (
      <Box aria-label="Без позначок" component="span" role="img" sx={{ color: 'text.disabled' }}>
        —
      </Box>
    );
  }
  return (
    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5, justifyContent: 'center', py: 1 }}>
      {!row.inStock && <StatusPill label="Немає" tone="neutral" />}
      {row.isSale && <StatusPill label="Акція" tone="warning" />}
      {row.isNew && <StatusPill label="Новинка" tone="info" />}
    </Stack>
  );
}
