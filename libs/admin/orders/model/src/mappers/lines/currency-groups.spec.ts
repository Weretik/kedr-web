import { currencyGroups, isSplitCheckout } from './currency-groups';

import type { CurrencyLine } from './currency-groups';

const line = (
  productId: string,
  currency: CurrencyLine['currency'],
  lineAmount: number | null,
  quantity = 1,
  priceAdjustment = 0,
) => ({ productId, currency, lineAmount, quantity, priceAdjustment });

describe('currencyGroups', () => {
  it('puts lines without a price first, then hryvnias, then dollars, keeping the line order', () => {
    const groups = currencyGroups([
      line('usd-1', 'USD', 250),
      line('uah-1', 'UAH', 5580),
      line('none', null, null),
      line('uah-2', 'UAH', 2316),
    ]);

    expect(groups.map((group) => group.currency)).toEqual([null, 'UAH', 'USD']);
    expect(groups[1].lines.map((item) => item.productId)).toEqual(['uah-1', 'uah-2']);
  });

  it('totals each currency on its own and never adds hryvnias to dollars', () => {
    const groups = currencyGroups([
      line('a', 'UAH', 5580.1, 12, -20),
      line('b', 'UAH', 2200.2, 10, 8),
      line('c', 'USD', 148, 8, -0.4),
    ]);

    expect(groups).toEqual([
      expect.objectContaining({ currency: 'UAH', total: 7780.3, adjustmentAmount: -160 }),
      expect.objectContaining({ currency: 'USD', total: 148, adjustmentAmount: -3.2 }),
    ]);
  });

  it('has no total for a currency while one of its lines has no amount yet', () => {
    expect(currencyGroups([line('a', 'UAH', 10), line('b', 'UAH', null)])[0].total).toBeNull();
  });

  it('returns no groups for no lines', () => {
    expect(currencyGroups([])).toEqual([]);
  });
});

describe('isSplitCheckout', () => {
  it('is true only when hryvnia and dollar lines are both present', () => {
    expect(isSplitCheckout(currencyGroups([line('a', 'UAH', 1), line('b', 'USD', 1)]))).toBe(true);
    expect(isSplitCheckout(currencyGroups([line('a', 'UAH', 1), line('b', null, null)]))).toBe(
      false,
    );
  });
});
