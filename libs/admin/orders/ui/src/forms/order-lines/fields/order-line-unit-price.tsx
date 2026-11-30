import { priceAdjustmentTone } from '@admin/orders/model';
import { formatMoney } from '@admin/shared/money';
import { Box, Typography } from '@mui/material';

import type { LinePricing } from '@admin/orders/model';

const numeric = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Formats an amount of the line in its currency; «—» while unknown. */
export const lineMoney = (line: LinePricing, value: number | null) =>
  value === null || line.currency === null ? '—' : formatMoney(value, line.currency);

/**
 * The price for one unit: «Немає ціни» without one; with a discount or markup the customer price is
 * struck through and the new price sits under it in red or green, both on the right edge.
 */
export function OrderLineUnitPrice({ line }: { line: LinePricing }) {
  if (line.noPrice)
    return (
      <Typography color="error.main" component="span" variant="body2">
        Немає ціни
      </Typography>
    );
  const tone = priceAdjustmentTone(line.priceAdjustment);
  if (tone === 'none' || line.unitPrice === null)
    return (
      <Box component="span" sx={numeric}>
        {lineMoney(line, line.baseUnitPrice)}
      </Box>
    );
  return (
    // A column aligned to the right edge, so the price stays in line with the other rows.
    <Box
      component="span"
      sx={{ ...numeric, alignItems: 'flex-end', display: 'inline-flex', flexDirection: 'column' }}
    >
      <Box component="s" sx={{ color: 'text.secondary' }}>
        {lineMoney(line, line.baseUnitPrice)}
      </Box>
      <Box
        component="span"
        sx={{ color: tone === 'discount' ? 'error.main' : 'success.main', fontWeight: 600 }}
      >
        {lineMoney(line, line.unitPrice)}
      </Box>
    </Box>
  );
}
