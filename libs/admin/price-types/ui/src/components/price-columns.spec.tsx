import { render, screen, within } from '@testing-library/react';

import { PriceColumns } from './price-columns';

const plain = (text: string | null) => (text ?? '').replace(/\s/g, ' ');

describe('PriceColumns', () => {
  it('shows each price in its own currency and marks the site price', () => {
    render(
      <PriceColumns
        prices={[
          {
            priceTypeId: 1,
            priceTypeName: '*ОПТ $',
            amount: 7.2,
            currency: 'USD',
            isSitePrice: false,
          },
          {
            priceTypeId: 11,
            priceTypeName: 'Розница',
            amount: 378,
            currency: 'UAH',
            isSitePrice: true,
          },
        ]}
      />,
    );

    const [hryvnias, dollars] = screen.getAllByRole('list');
    expect(plain(within(hryvnias).getByRole('listitem').textContent)).toBe(
      'Розницаціна на сайті378,00 ₴',
    );
    expect(plain(within(dollars).getByRole('listitem').textContent)).toBe('*ОПТ $7,20 $');
    expect(screen.getByRole('heading', { name: '₴ Гривня' })).toBeTruthy();
  });
});
