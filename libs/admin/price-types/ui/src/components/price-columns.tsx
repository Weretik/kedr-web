import { priceColumns } from '@admin/price-types/model';
import { currencyName, currencySymbol, formatMoney } from '@admin/shared/money';
import { Box, Stack, Typography } from '@mui/material';

import type { ProductPrice } from '@admin/price-types/model';

function PriceLine({ price }: { price: ProductPrice }) {
  return (
    <Stack
      component="li"
      direction="row"
      spacing={2}
      sx={{
        // The colour goes after the width: the `borderTop` shorthand resets it.
        borderTop: 1,
        borderColor: 'divider',
        justifyContent: 'space-between',
        py: 1,
        '&:first-of-type': { borderTop: 0 },
      }}
    >
      <Typography sx={{ minWidth: 0, overflowWrap: 'anywhere' }} variant="body2">
        {price.priceTypeName}
        {price.isSitePrice && (
          <Typography
            component="span"
            sx={{ color: 'primary.dark', fontWeight: 700, ml: 1, whiteSpace: 'nowrap' }}
            variant="caption"
          >
            ціна на сайті
          </Typography>
        )}
      </Typography>
      <Typography
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
        variant="body2"
      >
        {formatMoney(price.amount, price.currency)}
      </Typography>
    </Stack>
  );
}

/** Every price of a product: one column per currency, never converted or added. */
export function PriceColumns({ prices }: { prices: readonly ProductPrice[] }) {
  return (
    <Box
      sx={{
        columnGap: 4,
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
        rowGap: 2,
      }}
    >
      {priceColumns(prices).map((column) => (
        <Box key={column.currency}>
          <Typography color="text.secondary" component="h3" sx={{ pb: 0.5 }} variant="subtitle2">
            {currencySymbol(column.currency)} {currencyName(column.currency)}
          </Typography>
          <Box component="ul" sx={{ m: 0, p: 0 }}>
            {column.prices.map((price) => (
              <PriceLine key={price.priceTypeId} price={price} />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
