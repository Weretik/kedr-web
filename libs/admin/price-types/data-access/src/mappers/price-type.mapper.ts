import { priceTypeListSchema, priceTypeSchema } from '../validators/price-type.schemas';

import type { PriceTypeDto, SetPriceTypeCurrencyBody } from '../contracts/price-type.contract';
import type { PriceType } from '@admin/price-types/model';
import type { Currency } from '@admin/shared/money';

export const mapPriceType = (value: unknown): PriceType =>
  priceTypeSchema.parse(value) satisfies PriceTypeDto;

export const mapPriceTypes = (value: unknown): PriceType[] => priceTypeListSchema.parse(value);

export const toSetCurrencyBody = (currency: Currency): SetPriceTypeCurrencyBody => ({ currency });
