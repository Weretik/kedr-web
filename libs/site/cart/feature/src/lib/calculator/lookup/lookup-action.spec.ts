import { lookupCodes, findProducts } from './lookup-action';

vi.mock('./read-products', () => ({ readCodes: vi.fn(), searchProducts: vi.fn() }));
it('rejects invalid inputs before calling loaders', async () => {
  expect(await lookupCodes('uk', ['1', '1'])).toBeNull();
  expect(await lookupCodes('ru', ['1', '2', '3', '4', '5', '6'])).toBeNull();
  expect(await findProducts('ru', 'a', -1)).toBeNull();
  expect(await findProducts('ru', 'a'.repeat(101), 1)).toBeNull();
});
