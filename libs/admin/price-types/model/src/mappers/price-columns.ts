import { currencies } from '@admin/shared/money';

import type { ProductPrice } from '../entities/product-price';
import type { Currency } from '@admin/shared/money';

export interface PriceColumn {
  currency: Currency;
  prices: ProductPrice[];
}

/** The prices of a product by currency, hryvnias first; the site price leads its column. */
export function priceColumns(prices: readonly ProductPrice[]): PriceColumn[] {
  return currencies
    .map((currency) => ({
      currency,
      prices: prices
        .filter((price) => price.currency === currency)
        .sort((left, right) => Number(right.isSitePrice) - Number(left.isSitePrice)),
    }))
    .filter((column) => column.prices.length > 0);
}
