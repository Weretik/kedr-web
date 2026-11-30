import type { Currency } from '@admin/shared/money';

export interface CustomerListItem {
  counterpartyId: string;
  name: string;
  phone: string | null;
}

export interface CustomerDetail extends CustomerListItem {
  email: string;
  defaultPriceTypeId: number;
  defaultPriceTypeName: string | null;
  /** Currency of the price type; null when the type is missing from the catalog. */
  defaultPriceTypeCurrency: Currency | null;
  categoryPriceTypes: readonly {
    categoryId: number;
    categoryName: string | null;
    priceTypeId: number;
    priceTypeName: string | null;
    priceTypeCurrency: Currency | null;
  }[];
}
