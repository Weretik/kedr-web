import { orderDocumentLines } from './order-document-lines';

describe('orderDocumentLines', () => {
  it('derives the unit price of each stored line and gives it the currency of the order', () => {
    expect(
      orderDocumentLines({
        currency: 'USD',
        lines: [
          {
            productId: '7',
            productName: 'Замок',
            quantity: 3,
            amount: 55.5,
            priceAdjustment: -0.4,
          },
        ],
      }),
    ).toEqual([
      {
        productId: '7',
        productName: 'Замок',
        quantity: 3,
        priceAdjustment: -0.4,
        unitPrice: 18.5,
        lineAmount: 55.5,
        currency: 'USD',
      },
    ]);
  });
});
