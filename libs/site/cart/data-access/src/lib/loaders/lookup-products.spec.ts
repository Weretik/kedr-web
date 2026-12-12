import { lookupCalculatorCatalog, searchCalculatorCatalog } from './lookup-products';

const { byCode, byName, byTerm } = vi.hoisted(() => ({
  byCode: vi.fn(),
  byName: vi.fn(),
  byTerm: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('./calculator-products', () => ({
  findCalculatorProductByCode: byCode,
  findCalculatorProductsByName: byName,
  findCalculatorProductsByTerm: byTerm,
}));

const product = (code: number) => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice: 1,
  inStock: true,
});

describe('calculator catalog lookup', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('resolves codes and names into found, missing and failed outcomes', async () => {
    byCode.mockImplementation(async (_locale: string, code: number) => {
      if (code === 3) throw new Error('down');
      return code === 2 ? null : product(code);
    });
    byName.mockResolvedValue([product(9)]);

    expect(
      await lookupCalculatorCatalog({ locale: 'uk', codes: [1, 2, 3], names: ['ручка'] }),
    ).toEqual({
      codes: {
        1: { state: 'found', product: product(1) },
        2: { state: 'missing' },
        3: { state: 'failed' },
      },
      names: { ручка: { state: 'found', products: [product(9)] } },
    });
  });

  it('runs at most four reads at a time', async () => {
    let running = 0;
    let peak = 0;
    byCode.mockImplementation(async (_locale: string, code: number) => {
      running += 1;
      peak = Math.max(peak, running);
      await new Promise((resolve) => setTimeout(resolve, 1));
      running -= 1;
      return product(code);
    });

    await lookupCalculatorCatalog({
      locale: 'uk',
      codes: Array.from({ length: 20 }, (_, i) => i + 1),
      names: [],
    });
    expect(peak).toBe(4);
    expect(byCode).toHaveBeenCalledTimes(20);
  });

  it('answers a failed search without throwing', async () => {
    byTerm.mockRejectedValue(new Error('down'));
    expect(await searchCalculatorCatalog('uk', 'ручка')).toEqual({ kind: 'failed' });
    byTerm.mockResolvedValue([product(1)]);
    expect(await searchCalculatorCatalog('uk', 'ручка')).toEqual({
      kind: 'ok',
      products: [product(1)],
    });
  });
});
