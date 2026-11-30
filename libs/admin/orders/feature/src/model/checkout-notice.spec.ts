import { checkoutNotice } from './checkout-notice';

const order = (orderNumber: string, currency: 'UAH' | 'USD') => ({
  orderId: 1,
  orderNumber,
  currency,
  totalAmount: 1,
  syncStatus: 'Pending',
});

describe('checkoutNotice', () => {
  it('names the one order', () => {
    expect(checkoutNotice({ checkoutId: 'c', orders: [order('SO-1', 'UAH')] })).toBe(
      'Замовлення SO-1 оформлено.',
    );
  });

  it('names both orders of a split checkout with their currency', () => {
    expect(
      checkoutNotice({ checkoutId: 'c', orders: [order('SO-1', 'UAH'), order('SO-2', 'USD')] }),
    ).toBe('Оформлено 2 замовлення: SO-1 у гривнях і SO-2 у доларах.');
  });
});
