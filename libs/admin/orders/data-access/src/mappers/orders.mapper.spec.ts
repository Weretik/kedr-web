import { describe, expect, it } from 'vitest';

import {
  mapCheckoutResult,
  mapCustomerPrices,
  mapDraftRecord,
  mapOrderConflict,
  mapOrderPage,
  mapOrderRecord,
  mapQuote,
  toInputLines,
} from './orders.mapper';

const orderRow = {
  orderId: 12,
  orderNumber: 'SO-12',
  counterpartyId: 'C1',
  counterpartyName: 'Клієнт',
  createdAtUtc: '2026-10-21T10:00:00Z',
  lineCount: 1,
  totalAmount: 20,
  currency: 'UAH',
  checkoutId: null,
  syncStatus: 'Pending',
  adjustmentAmount: 0,
};
const quotedLine = {
  productId: '7',
  productName: 'Товар',
  quantity: 1,
  unitPrice: 12,
  lineAmount: 12,
  baseUnitPrice: 12,
  priceAdjustment: 0,
  currency: 'USD',
};

describe('Admin workspace runtime contract', () => {
  it('keeps server paging and count rather than deriving total from page length', () => {
    expect(
      mapOrderPage({
        pagedInfo: { pageNumber: 2, pageSize: 20, totalPages: 4, totalRecords: 61 },
        value: [{ ...orderRow, adjustmentAmount: -100 }],
      }).pageInfo.totalRecords,
    ).toBe(61);
  });
  it('keeps the currency and checkout of each order', () => {
    const checkoutId = '0193a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b';
    const page = mapOrderPage({
      pagedInfo: { pageNumber: 1, pageSize: 20, totalPages: 1, totalRecords: 2 },
      value: [orderRow, { ...orderRow, orderId: 13, currency: 'USD', checkoutId }],
    });
    expect(page.items.map((item) => [item.currency, item.checkoutId])).toEqual([
      ['UAH', null],
      ['USD', checkoutId],
    ]);
  });
  it('refuses an order in an unknown currency', () => {
    expect(() =>
      mapOrderPage({
        pagedInfo: { pageNumber: 1, pageSize: 20, totalPages: 1, totalRecords: 1 },
        value: [{ ...orderRow, currency: 'EUR' }],
      }),
    ).toThrow();
  });
  it('keeps the site order an order was made from, and none for a manager order', () => {
    const siteOrderId = '3f2b8c1e-7a4d-4e1b-9c2a-1d2e3f4a5b6c';
    const page = mapOrderPage({
      pagedInfo: { pageNumber: 1, pageSize: 20, totalPages: 1, totalRecords: 2 },
      value: [
        { ...orderRow, siteOrderId, siteOrderNumber: '3F2B8C1E' },
        { ...orderRow, orderId: 13 },
      ],
    });
    expect(page.items.map((item) => [item.siteOrderId, item.siteOrderNumber])).toEqual([
      [siteOrderId, '3F2B8C1E'],
      [null, null],
    ]);
  });
  it('rejects a quote with missing prices before checkout', () => {
    expect(() =>
      mapQuote({
        counterpartyId: 'C1',
        lines: [{ ...quotedLine, unitPrice: null, lineAmount: null }],
        totals: [],
        totalAmount: 0,
        quoteFingerprint: 'F',
      }),
    ).toThrow();
  });
  it('keeps the totals of a quote per currency, hryvnias first', () => {
    const quote = mapQuote({
      counterpartyId: 'C1',
      lines: [quotedLine, { ...quotedLine, productId: '8', currency: 'UAH', lineAmount: 300 }],
      totals: [
        { currency: 'UAH', amount: 300, adjustmentAmount: 0 },
        { currency: 'USD', amount: 12, adjustmentAmount: 0 },
      ],
      totalAmount: 300,
      quoteFingerprint: 'F',
    });
    expect(quote.lines.map((line) => line.currency)).toEqual(['USD', 'UAH']);
    expect(quote.totals.map((total) => [total.currency, total.amount])).toEqual([
      ['UAH', 300],
      ['USD', 12],
    ]);
  });
  it('keeps an unavailable draft editable with version and saved lines', () => {
    const detail = mapDraftRecord({
      draftId: 1,
      version: 'abc',
      title: 'Повторити',
      note: null,
      counterpartyId: 'C1',
      counterpartyName: 'Клієнт',
      createdAtUtc: '2026-10-21T10:00:00Z',
      updatedAtUtc: '2026-10-21T10:00:00Z',
      lines: [
        {
          productId: '7',
          productName: null,
          quantity: 2,
          unitPrice: null,
          lineAmount: null,
          baseUnitPrice: null,
          priceAdjustment: -50,
          currency: null,
        },
      ],
      totals: [],
      totalAmount: null,
      pricingStatus: 'Unavailable',
      pricingErrorCode: 'unavailable_price',
    });
    expect(detail.lines[0]).toMatchObject({ productId: '7', quantity: 2, priceAdjustment: -50 });
    expect(detail.lines[0].currency).toBeNull();
    expect(detail.version).toBe('abc');
    expect(detail.totals).toEqual([]);
  });
  it('parses current quote from a 409 price conflict', () => {
    expect(
      mapOrderConflict({
        code: 'quote_changed',
        quote: {
          counterpartyId: 'C1',
          lines: [quotedLine],
          totals: [{ currency: 'USD', amount: 12, adjustmentAmount: 0 }],
          totalAmount: 0,
          quoteFingerprint: 'new',
        },
      })?.quote?.totals,
    ).toEqual([{ currency: 'USD', amount: 12, adjustmentAmount: 0 }]);
  });
  it('sums the per-unit adjustment of a stored order and keeps its linked orders', () => {
    const order = mapOrderRecord({
      ...orderRow,
      lineCount: undefined,
      adjustmentAmount: undefined,
      totalAmount: 150,
      lines: [
        { productId: '7', productName: 'Товар', quantity: 3, amount: 150, priceAdjustment: -50 },
      ],
      linkedOrders: [{ orderId: 13, orderNumber: 'SO-13', currency: 'USD' }],
      deliveryDate: '2026-12-30',
    });
    expect(order.deliveryDate).toBe('2026-12-30');
    expect(order.adjustmentAmount).toBe(-150);
    expect(order.linkedOrders).toEqual([{ orderId: 13, orderNumber: 'SO-13', currency: 'USD' }]);
  });
  it('maps every order a checkout created', () => {
    const result = mapCheckoutResult({
      orderId: 20,
      orderNumber: 'SO-20',
      totalAmount: 9324,
      syncStatus: 'Pending',
      checkoutId: '0193a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b',
      orders: [
        {
          orderId: 20,
          orderNumber: 'SO-20',
          currency: 'UAH',
          totalAmount: 9324,
          syncStatus: 'Pending',
        },
        {
          orderId: 21,
          orderNumber: 'SO-21',
          currency: 'USD',
          totalAmount: 456.5,
          syncStatus: 'Pending',
        },
      ],
    });
    expect(result.checkoutId).toBe('0193a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b');
    expect(result.orders.map((order) => [order.orderNumber, order.currency])).toEqual([
      ['SO-20', 'UAH'],
      ['SO-21', 'USD'],
    ]);
  });
  it('maps customer prices with their currency and price type by product and always sends an adjustment', () => {
    expect(
      mapCustomerPrices({
        counterpartyId: 'C1',
        prices: [
          {
            productId: '7',
            unitPrice: 80,
            currency: 'USD',
            priceTypeId: 4,
            priceTypeName: '*ОПТ $',
            priceTypeRuleCategoryId: 10,
          },
          // A backend older than spec sales/010 R-13 sends no price type.
          { productId: '8', unitPrice: null, currency: null },
        ],
      }),
    ).toEqual({
      '7': {
        unitPrice: 80,
        currency: 'USD',
        priceTypeId: 4,
        priceTypeName: '*ОПТ $',
        priceTypeRuleCategoryId: 10,
      },
      '8': {
        unitPrice: null,
        currency: null,
        priceTypeId: null,
        priceTypeName: null,
        priceTypeRuleCategoryId: null,
      },
    });
    expect(toInputLines([{ productId: '7', quantity: 1 }])).toEqual([
      { productId: '7', quantity: 1, priceAdjustment: 0 },
    ]);
  });
});
