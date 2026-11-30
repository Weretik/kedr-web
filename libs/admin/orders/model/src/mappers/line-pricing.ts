import { adjustedLine, adjustedPriceIssue } from './price-adjustment';

import type { CurrencyLine } from './currency-groups';
import type {
  CatalogLineInfo,
  CustomerPrice,
  LinePriceTypeSource,
  OrderInputLine,
  OrderQuote,
} from '../entities/orders-model';
import type { Currency } from '@admin/shared/money';

export interface LinePriceSources {
  quote: OrderQuote | null;
  previewQuote?: OrderQuote | null;
  /** Customer prices and their currency by product ID, read before a full quote is available. */
  customerPrices?: Record<string, CustomerPrice>;
  /** True once a customer is chosen: retail catalog prices are then never shown as the price. */
  hasCustomer: boolean;
  catalog: Map<string, CatalogLineInfo>;
}

/** The customer's price type of a line and the category of the rule that chose it (null = default type). */
export interface LinePriceType {
  id: number;
  /** Null while 1C has not sent the type. */
  name: string | null;
  ruleCategoryId: number | null;
}

export interface LinePricing extends CurrencyLine {
  productId: string;
  productName: string;
  quantity: number;
  priceAdjustment: number;
  baseUnitPrice: number | null;
  unitPrice: number | null;
  /** Currency of the line's price type; retail prices are in hryvnias; null without a price. */
  currency: Currency | null;
  /** True while the price is the retail catalog price because no customer is chosen yet. */
  retail: boolean;
  /** True when the customer's prices are known and this product has none. */
  noPrice: boolean;
  /** Stock from the catalog; null when unknown. */
  stock: number | null;
  /** Why the line cannot be ordered as entered, for example a discount above the price. */
  issue: string | null;
  /** Category name from the catalog; null when unknown. */
  categoryName: string | null;
  /** The customer's price type for the product; null for retail prices or while unknown. */
  priceType: LinePriceType | null;
}

const toPriceType = (source: LinePriceTypeSource | undefined): LinePriceType | null =>
  source?.priceTypeId == null
    ? null
    : {
        id: source.priceTypeId,
        name: source.priceTypeName,
        ruleCategoryId: source.priceTypeRuleCategoryId,
      };

/** Retail prices of the site price type are always in hryvnias. */
const retailCurrency: Currency = 'UAH';

/** Picks the best known price for a line: current quote, last quote, customer prices, then retail. */
export function priceLine(line: OrderInputLine, sources: LinePriceSources): LinePricing {
  const current = sources.quote?.lines.find((item) => item.productId === line.productId);
  const previous = sources.previewQuote?.lines.find((item) => item.productId === line.productId);
  const product = sources.catalog.get(line.productId);
  const customerPrice = sources.customerPrices?.[line.productId];
  const retail = !sources.hasCustomer;
  const priceAdjustment = line.priceAdjustment ?? 0;
  const known = current ?? previous;
  const baseUnitPrice =
    known?.baseUnitPrice ?? (retail ? product?.unitPrice : customerPrice?.unitPrice) ?? null;
  const currency = known?.currency ?? (retail ? retailCurrency : customerPrice?.currency) ?? null;
  const base = {
    productId: line.productId,
    productName: known?.productName ?? product?.productName ?? 'Назва товару недоступна',
    quantity: line.quantity,
    priceAdjustment,
    baseUnitPrice,
    retail: current ? false : retail,
    noPrice: !known && !retail && customerPrice !== undefined && customerPrice.unitPrice === null,
    stock: product?.stock ?? null,
    categoryName: product?.categoryName ?? null,
    priceType:
      retail && !current ? null : toPriceType(known?.priceTypeId != null ? known : customerPrice),
  };
  if (current)
    return {
      ...base,
      currency: current.currency,
      unitPrice: current.unitPrice,
      lineAmount: current.lineAmount,
      issue: null,
    };
  if (baseUnitPrice === null || currency === null)
    return { ...base, currency: null, unitPrice: null, lineAmount: null, issue: null };
  return {
    ...base,
    currency,
    ...adjustedLine(baseUnitPrice, priceAdjustment, line.quantity),
    issue: adjustedPriceIssue(baseUnitPrice, priceAdjustment, currency),
  };
}
