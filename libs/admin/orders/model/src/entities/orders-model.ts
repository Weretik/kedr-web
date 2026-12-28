import type { Currency } from '@admin/shared/money';

/** Longest manager comment; the server appends the currency label and the pair number for 1C. */
/** Backend Order.CommentMaxLength (1000) minus 64 characters reserved for the 1C currency and pair marks. */
export const orderCommentMaxLength = 936;

export interface OrderInputLine {
  productId: string;
  quantity: number;
  /** Per-unit discount (negative) or markup (positive) in the line's currency; missing means 0. */
  priceAdjustment?: number;
}
/**
 * The customer's price type that priced a product and the category of the customer rule that chose
 * it (`priceTypeRuleCategoryId` null = the default type). All null while unknown.
 */
export interface LinePriceTypeSource {
  priceTypeId: number | null;
  /** Null while 1C has not sent the type. */
  priceTypeName: string | null;
  priceTypeRuleCategoryId: number | null;
}
/** Price type fields come with a draft line; a stored order line has none. */
export interface PricedLine extends OrderInputLine, Partial<LinePriceTypeSource> {
  productName: string | null;
  /** Final unit price including the adjustment. */
  unitPrice: number | null;
  lineAmount: number | null;
  /** The customer's unit price before the adjustment, when known. */
  baseUnitPrice?: number | null;
  /** Currency of the line's price type; null when the line has no price. */
  currency: Currency | null;
}
export interface QuotedLine extends OrderInputLine, LinePriceTypeSource {
  productName: string;
  /** Final unit price: the customer price plus the adjustment. */
  unitPrice: number;
  lineAmount: number;
  /** The customer's unit price before the adjustment. */
  baseUnitPrice: number;
  priceAdjustment: number;
  /** Currency of the price type the customer buys this product by. */
  currency: Currency;
}
/** Total of the lines of one currency; amounts in different currencies are never added. */
export interface CurrencyTotal {
  currency: Currency;
  amount: number;
  /** Sum of discounts (negative) and markups (positive) over all units of that currency. */
  adjustmentAmount: number;
}
/** The chosen customer's price for one product; null fields when there is no price. */
export interface CustomerPrice extends LinePriceTypeSource {
  unitPrice: number | null;
  currency: Currency | null;
}
export interface CatalogLineInfo {
  productId: string;
  productName: string;
  /** Retail price of the site price type, in hryvnias. */
  unitPrice: number | null;
  /** Stock in the catalog; null when unknown. */
  stock: number | null;
}
export interface OrderQuote {
  counterpartyId: string;
  lines: QuotedLine[];
  /** One entry per currency present, hryvnias first. */
  totals: CurrencyTotal[];
  quoteFingerprint: string;
}
export interface PageInfo {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalRecords: number;
}
export interface Page<T> {
  items: T[];
  pageInfo: PageInfo;
}
export interface OrderSummary {
  orderId: number;
  orderNumber: string;
  counterpartyId: string;
  counterpartyName: string;
  createdAtUtc: string;
  lineCount: number;
  totalAmount: number;
  /** An order holds lines of one currency; 1C takes it from the first line. */
  currency: Currency;
  /** The checkout that created this order together with its pair in the other currency; null for old orders. */
  checkoutId: string | null;
  syncStatus: string;
  /** Why 1C refused the order or why the last attempt failed; null while nothing went wrong. */
  syncError: string | null;
  /** Attempts to reach 1C so far. */
  syncAttempts: number;
  syncLastAttemptAtUtc: string | null;
  /** When the next automatic attempt runs; null when none is planned. */
  syncNextAttemptAtUtc: string | null;
  /** Sum of discounts (negative) and markups (positive) over all units. */
  adjustmentAmount: number;
  /** The site order this order was made from; null for a manager's order. */
  siteOrderId: string | null;
  /** Its 8-character number, as the site and Telegram show it. */
  siteOrderNumber: string | null;
}
export interface DraftSummary {
  draftId: number;
  title: string;
  counterpartyId: string;
  counterpartyName: string;
  updatedAtUtc: string;
  lineCount: number;
}
export interface OrderRecord extends OrderSummary {
  comment: string | null;
  lines: Array<OrderInputLine & { productName: string; amount: number; priceAdjustment: number }>;
  oneCDocumentNumber: string | null;
  /** Delivery day chosen at checkout, `YYYY-MM-DD`; null when none was. */
  deliveryDate: string | null;
  /** The other orders of the same checkout (the pair in the other currency). */
  linkedOrders: LinkedOrder[];
}
export interface LinkedOrder {
  orderId: number;
  orderNumber: string;
  currency: Currency;
}
export interface DraftRecord {
  draftId: number;
  version: string;
  title: string;
  note: string | null;
  counterpartyId: string;
  counterpartyName: string;
  createdAtUtc: string;
  updatedAtUtc: string;
  lines: PricedLine[];
  /** Totals per currency, hryvnias first; empty while pricing is unavailable. */
  totals: CurrencyTotal[];
  pricingStatus: 'Available' | 'Unavailable';
  pricingErrorCode: string | null;
}
export interface DraftInput {
  title: string;
  note: string | null;
  counterpartyId: string;
  lines: OrderInputLine[];
}
export interface ListQuery {
  page: number;
  pageSize: number;
  searchTerm?: string;
  counterpartyId?: string;
  createdFrom?: string;
  createdTo?: string;
  sort: string;
}
export interface CreatedOrder {
  orderId: number;
  orderNumber: string;
  currency: Currency;
  totalAmount: number;
  syncStatus: string;
}
/** One checkout creates one order per currency (hryvnias first) in one request. */
export interface CheckoutResult {
  checkoutId: string | null;
  orders: CreatedOrder[];
}
