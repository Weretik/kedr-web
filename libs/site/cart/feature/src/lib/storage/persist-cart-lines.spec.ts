import { persistCartLines } from './persist-cart-lines';

const line = {
  variantId: '1',
  quantity: 1,
  snapshot: { title: 'Ручка', unitPrice: 1, currency: 'UAH' as const, slug: '' },
};
const storage = () => ({
  write: vi.fn(() => ({ ok: true as const })),
  clear: vi.fn(() => ({ ok: false as const, reason: 'write-failed' })),
});

describe('persistCartLines', () => {
  it('writes a filled basket and clears an empty one', () => {
    const cart = storage();
    expect(persistCartLines(cart, [line])).toBeNull();
    expect(cart.write).toHaveBeenCalledWith([line]);
    expect(persistCartLines(cart, [])).toBe('write-failed');
    expect(cart.clear).toHaveBeenCalled();
  });
});
