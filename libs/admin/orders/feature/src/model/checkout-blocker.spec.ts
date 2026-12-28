import { checkoutBlocker } from './checkout-blocker';

import type { LinePricing } from '@admin/orders/model';

const line = (change: Partial<LinePricing> = {}): LinePricing => ({
  productId: 'P1',
  productName: 'Петля',
  quantity: 1,
  priceAdjustment: 0,
  baseUnitPrice: 96.5,
  unitPrice: 96.5,
  lineAmount: 96.5,
  currency: 'UAH',
  retail: false,
  noPrice: false,
  stock: 18,
  issue: null,
  priceType: null,
  ...change,
});
const state = (change: Partial<Parameters<typeof checkoutBlocker>[0]> = {}) => ({
  hasCustomer: true,
  pricing: [line()],
  calculating: false,
  quoteReady: true,
  quoteError: undefined,
  deliveryDateInvalid: false,
  ...change,
});

describe('checkoutBlocker', () => {
  it('lets the order go when everything is calculated', () => {
    expect(checkoutBlocker(state())).toBeNull();
  });

  it('asks for products, then for a customer', () => {
    expect(checkoutBlocker(state({ pricing: [] }))?.reason).toBe('Додайте товари з каталогу.');
    expect(checkoutBlocker(state({ hasCustomer: false }))?.reason).toBe('Оберіть клієнта.');
  });

  it('names a product without a customer price and one with a wrong discount', () => {
    expect(checkoutBlocker(state({ pricing: [line({ noPrice: true })] }))?.reason).toBe(
      '«Петля»: у клієнта немає ціни на цей товар. Приберіть товар або оберіть іншого клієнта.',
    );
    expect(
      checkoutBlocker(state({ pricing: [line({ issue: 'Найбільша знижка — 95,50 ₴.' })] }))?.reason,
    ).toBe('«Петля»: Найбільша знижка — 95,50 ₴.');
  });

  it('asks to fix a wrong delivery date', () => {
    expect(checkoutBlocker(state({ deliveryDateInvalid: true }))?.reason).toBe(
      'Перевірте дату доставки.',
    );
  });

  it('shows a running calculation as progress, and the server reason after it failed', () => {
    expect(checkoutBlocker(state({ calculating: true }))).toEqual({
      reason: 'Розраховуємо актуальну суму…',
      calculating: true,
    });
    expect(checkoutBlocker(state({ quoteReady: false, quoteError: 'Є 18 шт.' }))).toEqual({
      reason: 'Є 18 шт.',
      calculating: false,
    });
  });
});
