import { positionsLabel } from '@admin/orders/model';
import { formatMoney, inCurrencyLabel } from '@admin/shared/money';
import { Box, Stack, Typography } from '@mui/material';

import { PriceAdjustmentText } from './price-adjustment-text';

import type { Currency } from '@admin/shared/money';

export interface CurrencyTotalItem {
  currency: Currency;
  /** Null while the amount is not calculated yet. */
  amount: number | null;
  adjustmentAmount: number;
  lineCount?: number;
}

interface Props {
  totals: readonly CurrencyTotalItem[];
  /** The amounts are an estimate until the server confirms them. */
  preliminary?: boolean;
}

const numeric = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Totals per currency, one line each; hryvnias and dollars are never added or joined with «+». */
export function CurrencyTotals({ totals, preliminary = false }: Props) {
  const single = totals.length === 1;
  const suffix = preliminary ? ' (попередньо)' : '';
  return (
    <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {totals.map((total) => (
        <Box component="li" key={total.currency}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'baseline' }}>
            <Typography color="text.secondary" sx={{ flex: 1 }} variant="subtitle2">
              {single
                ? `Разом${suffix}`
                : `${inCurrencyLabel(total.currency)}${total.lineCount === undefined ? '' : ` · ${positionsLabel(total.lineCount)}`}${suffix}`}
            </Typography>
            <Typography component="p" sx={numeric} variant="h6">
              {total.amount === null
                ? 'Очікуємо розрахунок'
                : formatMoney(total.amount, total.currency)}
            </Typography>
          </Stack>
          {total.adjustmentAmount !== 0 && (
            <Typography sx={{ textAlign: 'right' }} variant="body2">
              <PriceAdjustmentText currency={total.currency} label value={total.adjustmentAmount} />
            </Typography>
          )}
        </Box>
      ))}
    </Stack>
  );
}
