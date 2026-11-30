import { CurrencyPill } from '@admin/shared/ui';
import { Stack } from '@mui/material';

import type { Currency } from '@admin/shared/money';

/** A price type name with its currency, so the manager sees why a product is in dollars. */
export function PriceTypeValue({
  name,
  currency,
}: {
  name: string | null;
  currency: Currency | null;
}) {
  return (
    <Stack
      component="span"
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center', flexWrap: 'wrap' }}
    >
      <span>{name ?? 'Назва недоступна'}</span>
      {currency && <CurrencyPill currency={currency} />}
    </Stack>
  );
}
