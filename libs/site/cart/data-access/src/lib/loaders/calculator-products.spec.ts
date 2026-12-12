import {
  findCalculatorProductByCode,
  findCalculatorProductsByName,
  findCalculatorProductsByTerm,
} from './calculator-products';

const { siteApiGet, cacheLife, cacheTag } = vi.hoisted(() => ({
  siteApiGet: vi.fn(),
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ cacheLife, cacheTag }));
vi.mock('@site/shared/api-client', async () => {
  const actual = await vi.importActual<typeof import('@site/shared/api-client')>(
    '../testing/api-client-errors',
  );
  return { siteApiGet, SiteApiUnavailableError: actual.SiteApiUnavailableError };
});

const row = (id: number, name = `P${id}`) => ({
  id,
  name,
  productSlug: `p-${id}`,
  photo: '',
  categoryId: 1,
  inStock: true,
  isSale: false,
  isNew: false,
  price: 10,
});
const page = (ids: number[]) => ({
  kind: 'ok',
  data: { value: ids.map((id) => row(id)), pagedInfo: {} },
});

describe('calculator product loaders', () => {
  beforeEach(() => vi.clearAllMocks());

  it('finds the exact code among substring matches, sorted by code, cached for hours', async () => {
    siteApiGet.mockResolvedValue(page([5, 12, 120, 312]));

    expect(await findCalculatorProductByCode('uk', 12)).toMatchObject({ code: 12 });
    expect(siteApiGet).toHaveBeenCalledWith('/api/catalog/{lang}/products', {
      path: { lang: 'uk' },
      query: { searchTerm: '12', sort: 'IdAsc', pageSize: 100 },
    });
    expect(cacheTag).toHaveBeenCalledWith('catalog', 'catalog:products');
    expect(cacheLife).toHaveBeenCalledWith('hours');
  });

  it('answers null when the code is not public and the page is not full', async () => {
    siteApiGet.mockResolvedValue(page([120, 312]));
    expect(await findCalculatorProductByCode('uk', 12)).toBeNull();
  });

  it('never guesses when a full page does not hold the code', async () => {
    siteApiGet.mockResolvedValue(page(Array.from({ length: 100 }, (_, index) => index + 200)));
    await expect(findCalculatorProductByCode('uk', 12)).rejects.toThrow('Site API unavailable');
  });

  it('throws, so a failed read is never cached', async () => {
    siteApiGet.mockResolvedValue({ kind: 'unavailable', status: 503 });
    await expect(findCalculatorProductByCode('uk', 12)).rejects.toThrow();
    await expect(findCalculatorProductsByTerm('uk', 'ручка')).rejects.toThrow();
    expect(cacheLife).not.toHaveBeenCalled();
  });

  it('puts the exact code first in search results', async () => {
    siteApiGet.mockResolvedValue(page([5, 102, 10]));
    const products = await findCalculatorProductsByTerm('ru', '10');
    expect(products.map((product) => product.code)).toEqual([10, 5, 102]);
    expect(siteApiGet).toHaveBeenCalledWith('/api/catalog/{lang}/products', {
      path: { lang: 'ru' },
      query: { searchTerm: '10', sort: 'IdAsc', pageSize: 20 },
    });
  });

  it('reads up to five name matches, available first', async () => {
    siteApiGet.mockResolvedValue(page([7, 8]));
    expect(await findCalculatorProductsByName('uk', 'ручка Cali')).toHaveLength(2);
    expect(siteApiGet).toHaveBeenCalledWith('/api/catalog/{lang}/products', {
      path: { lang: 'uk' },
      query: { searchTerm: 'ручка Cali', sort: 'AvailabilityThenName', pageSize: 5 },
    });
  });
});
