import { positionsLabel } from '@admin/orders/model';
import { CurrencyPill } from '@admin/shared/ui';
import { Box, Typography } from '@mui/material';

import type { Currency } from '@admin/shared/money';

interface Props {
  /** «За замовчуванням» or the rule's category. */
  label: string;
  name: string | null;
  currency: Currency | null;
  /** Lines of the current order priced by this type. */
  used: number;
}

/** «Ручки → *ОПТ $ [USD] · 2 позиції»; a type without a currency is marked, as it cannot be ordered. */
export function PriceTypeLine({ label, name, currency, used }: Props) {
  return (
    <Box
      component="li"
      sx={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 0.75, listStyle: 'none' }}
    >
      <Typography color="text.secondary" component="span" variant="body2">
        {label} →
      </Typography>
      <Typography component="span" sx={{ fontWeight: 600 }} variant="body2">
        {name ?? 'Назва недоступна'}
      </Typography>
      {currency ? (
        <CurrencyPill currency={currency} />
      ) : (
        <Typography color="warning.main" component="span" variant="caption">
          валюту не задано
        </Typography>
      )}
      {used > 0 && (
        <Typography color="primary.main" component="span" variant="caption">
          · {positionsLabel(used)} у замовленні
        </Typography>
      )}
    </Box>
  );
}
