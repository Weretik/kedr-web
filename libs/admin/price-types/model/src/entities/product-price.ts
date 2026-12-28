import type { Currency } from '@admin/shared/money';

/** The price of a product in one price type. */
export interface ProductPrice {
  priceTypeId: number;
  priceTypeName: string;
  amount: number;
  currency: Currency;
  /** The retail type the public site shows. */
  isSitePrice: boolean;
}
