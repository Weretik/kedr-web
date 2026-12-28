import { currencies } from '@admin/shared/money';
import { z } from 'zod';

/** Runtime shape of order responses; mappers receive data that passed these schemas. */
const positive = z.number().int().positive();
const nonNegative = z.number().nonnegative();
const date = z.string().datetime({ offset: true });
export const pageInfoSchema = z.object({
  pageNumber: positive,
  pageSize: positive,
  totalPages: z.number().int().nonnegative(),
  totalRecords: z.number().int().nonnegative(),
});
const adjustment = z.number();
const currency = z.enum(currencies);
/** Totals per currency; the legacy `totalAmount` (hryvnias only, for the old mobile app) is ignored. */
const currencyTotal = z.object({ currency, amount: nonNegative, adjustmentAmount: adjustment });
const inputLine = z.object({ productId: z.string().min(1), quantity: positive });
/** The price type that priced a line; missing from a backend older than spec sales/010 R-13. */
const priceType = {
  priceTypeId: z.number().int().nullable().default(null),
  priceTypeName: z.string().nullable().default(null),
  priceTypeRuleCategoryId: z.number().int().nullable().default(null),
};
const pricedLine = inputLine.extend({
  productName: z.string().nullable(),
  unitPrice: nonNegative.nullable(),
  lineAmount: nonNegative.nullable(),
  priceAdjustment: adjustment,
  baseUnitPrice: nonNegative.nullable(),
  currency: currency.nullable(),
  ...priceType,
});
const quotedLine = inputLine.extend({
  productName: z.string(),
  unitPrice: nonNegative,
  lineAmount: nonNegative,
  baseUnitPrice: nonNegative,
  priceAdjustment: adjustment,
  currency,
  ...priceType,
});
export const quoteSchema = z.object({
  counterpartyId: z.string().min(1),
  lines: quotedLine.array().min(1),
  totals: currencyTotal.array(),
  quoteFingerprint: z.string().min(1),
});
export const orderSummarySchema = z.object({
  orderId: positive,
  orderNumber: z.string(),
  counterpartyId: z.string(),
  counterpartyName: z.string(),
  createdAtUtc: date,
  lineCount: positive,
  totalAmount: nonNegative,
  currency,
  checkoutId: z.string().uuid().nullable(),
  syncStatus: z.string(),
  syncError: z.string().nullable().default(null),
  syncAttempts: z.number().int().nonnegative().default(0),
  syncLastAttemptAtUtc: date.nullable().default(null),
  syncNextAttemptAtUtc: date.nullable().default(null),
  adjustmentAmount: adjustment,
  siteOrderId: z.string().uuid().nullable().default(null),
  siteOrderNumber: z.string().nullable().default(null),
});
export const draftSummarySchema = z.object({
  draftId: positive,
  title: z.string(),
  counterpartyId: z.string(),
  counterpartyName: z.string(),
  updatedAtUtc: date,
  lineCount: positive,
});
export const orderRecordSchema = orderSummarySchema
  .omit({ lineCount: true, adjustmentAmount: true })
  .extend({
    comment: z.string().nullish(),
    lines: inputLine
      .extend({ productName: z.string(), amount: nonNegative, priceAdjustment: adjustment })
      .array(),
    oneCDocumentNumber: z.string().nullish(),
    deliveryDate: z.string().date().nullable().default(null),
    linkedOrders: z.object({ orderId: positive, orderNumber: z.string(), currency }).array(),
  });
export const draftRecordSchema = z.object({
  draftId: positive,
  version: z.string().min(1),
  title: z.string().min(1),
  note: z.string().nullish(),
  counterpartyId: z.string(),
  counterpartyName: z.string(),
  createdAtUtc: date,
  updatedAtUtc: date,
  lines: pricedLine.array(),
  totals: currencyTotal.array(),
  pricingStatus: z.enum(['Available', 'Unavailable']),
  pricingErrorCode: z.string().nullish(),
});
export const customerPricesSchema = z.object({
  counterpartyId: z.string(),
  prices: z
    .object({
      productId: z.string(),
      unitPrice: nonNegative.nullable(),
      currency: currency.nullable(),
      ...priceType,
    })
    .array(),
});
const createdOrder = z.object({
  orderId: positive,
  orderNumber: z.string(),
  currency,
  totalAmount: nonNegative,
  syncStatus: z.string(),
});
/** The top-level order fields repeat the first order for the old mobile app; `orders` holds them all. */
export const checkoutResultSchema = z.object({
  checkoutId: z.string().uuid().nullable(),
  orders: createdOrder.array().min(1),
});
export const orderPageSchema = z.object({
  pagedInfo: pageInfoSchema,
  value: orderSummarySchema.array(),
});
export const draftPageSchema = z.object({
  pagedInfo: pageInfoSchema,
  value: draftSummarySchema.array(),
});
export const orderConflictSchema = z.object({ code: z.string(), quote: quoteSchema.nullish() });
