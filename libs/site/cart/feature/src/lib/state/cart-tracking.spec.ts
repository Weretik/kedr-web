import { trackAddedToCart, trackSentOrder } from './cart-tracking';

const gtag = vi.fn();
beforeEach(() => {
  gtag.mockClear();
  window.gtag = gtag;
});
afterEach(() => {
  delete window.gtag;
});

const line = {
  variantId: '123',
  quantity: 2,
  snapshot: { title: 'Ручка', unitPrice: 425, currency: 'UAH' as const, slug: '' },
};
const item = { item_id: '123', item_name: 'Ручка', price: 425, quantity: 2 };

describe('cart tracking', () => {
  it('counts an addition with the price of the added product', () => {
    trackAddedToCart(
      {
        productId: '123',
        title: 'Ручка',
        unitPrice: 425,
        currency: 'UAH',
        slug: '',
        available: true,
      },
      2,
    );
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'add_to_cart', {
      currency: 'UAH',
      value: 850,
      items: [item],
    });
  });

  it('counts a created order', () => {
    trackSentOrder({ kind: 'created', orderId: 'order-1' }, [line], 850);
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'purchase', {
      transaction_id: 'order-1',
      currency: 'UAH',
      value: 850,
      items: [item],
    });
  });

  it('counts nothing for an order the server did not create', () => {
    trackSentOrder({ kind: 'uncertain', messages: [] }, [line], 850);
    expect(gtag).not.toHaveBeenCalled();
  });
});
