import { Box, Tooltip, Typography } from '@mui/material';

import type { LinePricing } from '@admin/orders/model';

/**
 * What the line is: the full product name on top, then «Код 10482 · Механізми · *ОПТ $» small and
 * muted; the price type says «за замовч.» when the customer's default type priced it.
 */
export function OrderLineProduct({ line }: { line: LinePricing }) {
  const type = line.priceType;
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }} variant="body2">
        {line.productName}
      </Typography>
      <Typography
        color="text.secondary"
        component="div"
        sx={{ overflowWrap: 'anywhere' }}
        variant="caption"
      >
        <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums' }}>
          Код {line.productId}
        </Box>
        {line.categoryName && ` · ${line.categoryName}`}
        {type && (
          <>
            {' · '}
            <Tooltip
              title={
                type.ruleCategoryId === null
                  ? 'Тип цін клієнта за замовчуванням'
                  : 'Тип цін за правилом клієнта для категорії товару'
              }
            >
              <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
                {type.name ?? `Тип ${type.id}`}
                {type.ruleCategoryId === null && ' (за замовч.)'}
              </Box>
            </Tooltip>
          </>
        )}
      </Typography>
    </Box>
  );
}
