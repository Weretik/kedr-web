import { createCalculatorPersistence } from './calculator-persistence';

const memoryStorage = () => {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
};

const browser = (hash = '') => {
  const storage = memoryStorage();
  const replaceState = vi.fn();
  return {
    storage,
    replaceState,
    window: {
      localStorage: storage,
      location: { hash, pathname: '/uk/order-calculator', search: '' },
      history: { state: null, replaceState },
    },
  };
};

describe('calculator persistence', () => {
  it('writes under its own key, never touching the cart, and reads back', () => {
    const { window, storage } = browser();
    const persistence = createCalculatorPersistence(() => window);
    expect(persistence.write([{ code: 5, quantity: 2 }], { 5: 10 })).toBe(true);
    expect([...storage.data.keys()]).toEqual(['kedr_order_calculator_v1']);
    expect(persistence.read()).toEqual({
      ok: true,
      entries: [{ code: 5, quantity: 2 }],
      prices: { 5: 10 },
    });
  });

  it('removes the key when the calculation is empty and treats a broken value as empty', () => {
    const { window, storage } = browser();
    const persistence = createCalculatorPersistence(() => window);
    storage.setItem('kedr_order_calculator_v1', '{broken');
    expect(persistence.read()).toEqual({ ok: true, entries: [], prices: {} });
    persistence.write([], {});
    expect(storage.data.size).toBe(0);
  });

  it('reports blocked storage so the page can work from memory', () => {
    const blocked = {
      localStorage: {
        getItem: () => {
          throw new Error('blocked');
        },
        setItem: () => {
          throw new Error('blocked');
        },
        removeItem: () => undefined,
      },
      location: { hash: '', pathname: '/uk/order-calculator', search: '' },
      history: { state: null, replaceState: vi.fn() },
    };
    const persistence = createCalculatorPersistence(() => blocked);
    expect(persistence.read()).toEqual({ ok: false });
    expect(persistence.write([{ code: 1, quantity: 1 }], {})).toBe(false);
  });

  it('reads a shared fragment and removes it from the address without a new history entry', () => {
    const { window, replaceState } = browser('#items=12x3');
    const persistence = createCalculatorPersistence(() => window);
    expect(persistence.readFragment()).toEqual({
      entries: [{ code: 12, quantity: 3 }],
      invalid: [],
    });
    persistence.clearFragment();
    expect(replaceState).toHaveBeenCalledWith(null, '', '/uk/order-calculator');
  });

  it('builds the share address from the current page', () => {
    const { window } = browser();
    const persistence = createCalculatorPersistence(() => ({
      ...window,
      location: { ...window.location, origin: 'https://classkedr.com.ua' },
    }));
    expect(persistence.shareUrl([{ code: 1, quantity: 2 }])).toBe(
      'https://classkedr.com.ua/uk/order-calculator#items=1x2',
    );
  });
});
