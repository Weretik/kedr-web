import type { PriceType } from '../entities/price-type';
import type { Currency } from '@admin/shared/money';

const inWords: Record<Currency, string> = { UAH: 'у гривнях', USD: 'у доларах' };
const pricesIn: Record<Currency, string> = { UAH: 'в гривнях', USD: 'в доларах' };

/** What changing the currency of a price type does, before the manager saves it; null without a change. */
export function currencyChangeNote(priceType: PriceType, currency: Currency): string | null {
  if (currency === priceType.currency) return null;
  return `Усі ціни типу «${priceType.name}» вважатимуться ${pricesIn[currency]}, без перерахунку сум. Товари за цим типом оформлюватимуться окремим замовленням ${inWords[currency]}.`;
}
