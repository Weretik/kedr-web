import { readCodes, searchProducts } from './read-products';

const { list, model } = vi.hoisted(() => ({ list: vi.fn(), model: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('@site/catalog/data-access', () => ({ getProductListPage: list }));
vi.mock('@site/product/data-access', () => ({ getSiteModel: model }));
const product = { sku: '12', name: 'A', selection: { color: 'black' }, price: 20, inStock: true };
it('checks article and axes, shares model reads, isolates failures', async () => {
  list
    .mockResolvedValue({ exactMatch: { slug: 'a', selection: { color: 'black' } }, items: [] })
    .mockRejectedValueOnce(Error());
  model.mockResolvedValue({ kind: 'ok', model: { products: [product] } });
  const result = await readCodes('uk', ['10', '12', '13']);
  expect(result['10'].problem).toBe('failed');
  expect(result['12'].price).toBe(20);
  expect(result['13'].problem).toBeTruthy();
  expect(model).toHaveBeenCalledTimes(1);
});
it('does not guess from model price or similar hits', async () => {
  list.mockResolvedValue({ items: [{ name: 'A', slug: 'a', price: 2 }], totalPages: 3 });
  expect((await readCodes('ru', ['12']))['12'].problem).toBe('ambiguous');
  expect(await searchProducts('ru', 'A', 1)).toMatchObject({ pages: 3, models: [{ slug: 'a' }] });
});
