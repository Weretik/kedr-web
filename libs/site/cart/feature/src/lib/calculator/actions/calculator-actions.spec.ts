import { lookupCalculatorCatalog, searchCalculatorCatalog } from '@site/cart/data-access';

import { lookupCalculatorProducts } from './lookup-calculator-products';
import { searchCalculatorProducts } from './search-calculator-products';

vi.mock('server-only', () => ({}));
vi.mock('@site/cart/data-access', () => ({
  lookupCalculatorCatalog: vi.fn(),
  searchCalculatorCatalog: vi.fn(),
}));

const lookup = vi.mocked(lookupCalculatorCatalog);
const search = vi.mocked(searchCalculatorCatalog);
const product = { code: 1, title: 'P', slug: 'p', unitPrice: 1, inStock: true };

describe('calculator Server Functions', () => {
  beforeEach(() => vi.clearAllMocks());

  it.each([
    null,
    { locale: 'en', term: 'ручка' },
    { locale: 'uk', term: 'a' },
    { locale: 'uk', term: 'x'.repeat(101) },
  ])('rejects invalid search input before the catalog read', async (input) => {
    expect(await searchCalculatorProducts(input)).toEqual({ kind: 'failed' });
    expect(search).not.toHaveBeenCalled();
  });

  it('searches with the trimmed term', async () => {
    search.mockResolvedValue({ kind: 'ok', products: [product] });
    expect(await searchCalculatorProducts({ locale: 'ru', term: '  ручка ' })).toEqual({
      kind: 'ok',
      products: [product],
    });
    expect(search).toHaveBeenCalledExactlyOnceWith('ru', 'ручка');
  });

  it.each([
    null,
    { locale: 'uk', codes: [0], names: [] },
    { locale: 'uk', codes: [], names: ['ab'] },
    { locale: 'uk', codes: Array.from({ length: 101 }, (_, i) => i + 1), names: [] },
  ])('rejects invalid lookup input', async (input) => {
    expect(await lookupCalculatorProducts(input)).toBeNull();
    expect(lookup).not.toHaveBeenCalled();
  });

  it('looks up distinct codes and names', async () => {
    const answer = { codes: { 1: { state: 'found' as const, product } }, names: {} };
    lookup.mockResolvedValue(answer);
    expect(await lookupCalculatorProducts({ locale: 'uk', codes: [1, 1], names: [] })).toEqual(
      answer,
    );
    expect(lookup).toHaveBeenCalledExactlyOnceWith({ locale: 'uk', codes: [1], names: [] });
  });

  it('answers null instead of throwing when the lookup breaks', async () => {
    lookup.mockRejectedValue(new Error('down'));
    expect(await lookupCalculatorProducts({ locale: 'uk', codes: [1], names: [] })).toBeNull();
  });
});
