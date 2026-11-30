import type { Currency } from '@admin/shared/money';

/** A 1C price type. 1C owns the name; staff set the currency in the admin, and every price of the type has it. */
export interface PriceType {
  id: number;
  name: string;
  currency: Currency;
}

/** A change of the currency of one price type. */
export interface PriceTypeCurrencyChange {
  priceTypeId: number;
  currency: Currency;
}
