import { useGetCustomerByIdQuery } from '@admin/clients/data-access';
import { Alert, Box, Button, Link, Skeleton, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import { PriceTypeLine } from './price-type-line';
import { priceTypeRuleLines } from './price-type-rules';

import type { CustomerPriceTypesProps } from '@admin/orders/feature';

const rulesWord = (count: number) => {
  const last = count % 10;
  const lastTwo = count % 100;
  if (last === 1 && lastTwo !== 11) return 'правило';
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'правила' : 'правил';
};

/**
 * App slot: the chosen customer's price types in the order's «Клієнт» card. Read only; the rules
 * that priced this order's lines come first, with their line counts.
 */
export function CustomerPriceTypes({ counterpartyId, usage }: CustomerPriceTypesProps) {
  const query = useGetCustomerByIdQuery(counterpartyId);
  const [unfolded, setUnfolded] = useState(false);
  if (query.isLoading)
    return (
      <Stack aria-label="Завантажуємо типи цін…" spacing={0.5}>
        {[0, 1, 2].map((row) => (
          <Skeleton key={row} variant="text" width={`${60 - row * 10}%`} />
        ))}
      </Stack>
    );
  if (query.isError || !query.data)
    return (
      <Alert
        action={<Button onClick={() => void query.refetch()}>Повторити</Button>}
        severity="warning"
      >
        Не вдалося завантажити типи цін клієнта. Ціни в замовленні від цього не залежать.
      </Alert>
    );
  const customer = query.data;
  const { shown, folded } = priceTypeRuleLines(customer.categoryPriceTypes, usage);
  return (
    <Box component="section" aria-label="Типи цін клієнта">
      <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Typography component="h3" sx={{ fontWeight: 700 }} variant="subtitle2">
          Типи цін клієнта
        </Typography>
        <Link
          component={RouterLink}
          rel="noopener"
          target="_blank"
          to={`/customers/${encodeURIComponent(counterpartyId)}`}
          variant="body2"
        >
          Картка клієнта ↗
        </Link>
      </Stack>
      <Stack component="ul" spacing={0.75} sx={{ m: 0, mt: 1, p: 0 }}>
        <PriceTypeLine
          currency={customer.defaultPriceTypeCurrency}
          label="За замовчуванням"
          name={customer.defaultPriceTypeName}
          used={usage.defaultCount}
        />
        {[...shown, ...(unfolded ? folded : [])].map((rule) => (
          <PriceTypeLine
            currency={rule.priceTypeCurrency}
            key={rule.categoryId}
            label={rule.categoryName ?? `Категорія ${rule.categoryId}`}
            name={rule.priceTypeName}
            used={rule.used}
          />
        ))}
      </Stack>
      {customer.categoryPriceTypes.length === 0 && (
        <Typography color="text.secondary" sx={{ mt: 0.5 }} variant="caption">
          Для всіх категорій діє тип за замовчуванням.
        </Typography>
      )}
      {folded.length > 0 && (
        <Button onClick={() => setUnfolded((value) => !value)} size="small" sx={{ mt: 0.5 }}>
          {unfolded ? 'Згорнути' : `Ще ${folded.length} ${rulesWord(folded.length)} клієнта`}
        </Button>
      )}
    </Box>
  );
}
