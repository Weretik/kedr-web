import { addToCartEvent, purchaseEvent } from './cart-events';

describe('cart events', () => {
  it('describes the added goods with their value', () => {
    expect(addToCartEvent({ id: '123', name: 'Ручка', price: 425 }, 2)).toEqual({
      name: 'add_to_cart',
      params: {
        currency: 'UAH',
        value: 850,
        items: [{ item_id: '123', item_name: 'Ручка', price: 425, quantity: 2 }],
      },
    });
  });

  it('describes a sent order without any data of the buyer', () => {
    const items = [{ id: '123', name: 'Ручка', price: 425, quantity: 2 }];
    expect(purchaseEvent('order-1', items, 850)).toEqual({
      name: 'purchase',
      params: {
        transaction_id: 'order-1',
        currency: 'UAH',
        value: 850,
        items: [{ item_id: '123', item_name: 'Ручка', price: 425, quantity: 2 }],
      },
    });
  });
});
