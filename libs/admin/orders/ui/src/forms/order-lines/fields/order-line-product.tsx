import { Box, Typography } from '@mui/material';

import type { LinePricing } from '@admin/orders/model';

/**
 * The product name and «Код 10482» under it. The price type is not repeated on every line (the
 * «Клієнт» card lists it); a line names it only when a category rule, not the customer's default
 * type, priced it.
 */
export function OrderLineProduct({ line }: { line: LinePricing }) {
  const ruleType = line.priceType?.ruleCategoryId != null ? line.priceType : null;
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
        {line.productName}
      </Typography>
      <Typography
        color="text.secondary"
        component="div"
        sx={{ fontVariantNumeric: 'tabular-nums' }}
        variant="caption"
      >
        Код {line.productId}
        {ruleType && ` · ${ruleType.name ?? `Тип ${ruleType.id}`}`}
      </Typography>
    </Box>
  );
}
