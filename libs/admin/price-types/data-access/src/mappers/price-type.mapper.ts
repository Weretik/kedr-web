import {
  priceTypeListSchema,
  priceTypeSchema,
  productPriceListSchema,
} from '../validators/price-type.schemas';

import type {
  PriceTypeDto,
  ProductPricesDto,
  SetPriceTypeCurrencyBody,
} from '../contracts/price-type.contract';
import type { PriceType, ProductPrice } from '@admin/price-types/model';
import type { Currency } from '@admin/shared/money';

export const mapPriceType = (value: unknown): PriceType =>
  priceTypeSchema.parse(value) satisfies PriceTypeDto;

export const mapPriceTypes = (value: unknown): PriceType[] => priceTypeListSchema.parse(value);

export const mapProductPrices = (value: unknown): ProductPrice[] =>
  productPriceListSchema.parse(value) satisfies ProductPricesDto;

export const toSetCurrencyBody = (currency: Currency): SetPriceTypeCurrencyBody => ({ currency });
