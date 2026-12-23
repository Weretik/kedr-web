import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { Box, Stack, Typography } from '@mui/material';

import type { LineError } from '@admin/orders/model';

export const lineErrorsId = (productId: string) => `order-line-errors-${productId}`;

/** The line's errors at full width under it, so no message is squeezed into a number column. */
export function OrderLineErrors({ productId, errors }: { productId: string; errors: LineError[] }) {
  return (
    <Stack id={lineErrorsId(productId)} role="alert" spacing={0.5} sx={{ color: 'error.main' }}>
      {errors.map((error) => (
        <Stack direction="row" key={error.label} spacing={1}>
          <ErrorOutlineIcon fontSize="small" />
          <Typography variant="body2">
            <Box component="strong" sx={{ fontWeight: 700 }}>
              {error.label}.
            </Box>{' '}
            {error.text}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
