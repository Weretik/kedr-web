import { currencyName, currencySymbol } from '@admin/shared/money';

import { StatusPill } from '../feedback/status-pill';

import type { Currency } from '@admin/shared/money';

interface CurrencyPillProps {
  currency: Currency;
  /** «₴ Гривня» instead of «₴ UAH», for group headings. */
  named?: boolean;
}

/** Neutral label of a currency: a currency is a fact, not a problem, so it never gets a tone. */
export function CurrencyPill({ currency, named = false }: CurrencyPillProps) {
  return (
    <StatusPill
      label={`${currencySymbol(currency)} ${named ? currencyName(currency) : currency}`}
      tone="neutral"
    />
  );
}
