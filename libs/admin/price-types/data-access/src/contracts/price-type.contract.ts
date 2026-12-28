import type { operations } from '@shared/api-contracts';

export type PriceTypeDto =
  operations['getAdminPriceTypes']['responses'][200]['content']['application/json'][number];
export type SetPriceTypeCurrencyBody =
  operations['setAdminPriceTypeCurrency']['requestBody']['content']['application/json'];
export type ProductPricesDto =
  operations['getAdminProductPrices']['responses'][200]['content']['application/json'];
