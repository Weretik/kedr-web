import { decodeShareFragment, encodeShareFragment } from './share-link';

describe('calculator share link', () => {
  it('round-trips codes and quantities in order', () => {
    const entries = [
      { code: 10234, quantity: 20 },
      { code: 20117, quantity: 1 },
    ];
    const fragment = encodeShareFragment(entries);
    expect(fragment).toBe('items=10234x20,20117x1');
    expect(decodeShareFragment(`#${fragment}`)).toEqual({ entries, invalid: [] });
  });

  it('returns null for a fragment that is not a calculation', () => {
    expect(decodeShareFragment('')).toBeNull();
    expect(decodeShareFragment('#top')).toBeNull();
  });

  it('reports invalid parts and keeps at most 100 entries', () => {
    const parts = [
      '5x2',
      'abc',
      '7x0',
      '8x1001',
      ...Array.from({ length: 120 }, (_, index) => `${index + 10}x1`),
    ];
    const result = decodeShareFragment(`#items=${parts.join(',')}`);
    expect(result?.invalid).toEqual(['abc', '7x0', '8x1001']);
    expect(result?.entries).toHaveLength(100);
    expect(result?.entries[0]).toEqual({ code: 5, quantity: 2 });
  });

  it('merges a repeated code', () => {
    expect(decodeShareFragment('#items=5x2,5x3')?.entries).toEqual([{ code: 5, quantity: 5 }]);
  });
});
