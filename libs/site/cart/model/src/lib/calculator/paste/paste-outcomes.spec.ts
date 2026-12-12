import { resolvePasteOutcomes } from './paste-outcomes';
import { parsePastedList } from './paste-parser';

const product = (
  code: number,
  extra: Partial<{ unitPrice: number | null; inStock: boolean }> = {},
) => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice: 10,
  inStock: true,
  ...extra,
});

const mode = (item: { inStock: boolean; unitPrice: number | null }) =>
  !item.inStock ? 'request-stock' : item.unitPrice ? 'cart' : 'request-price';

describe('paste outcomes', () => {
  const parsed = parsePastedList(
    [
      '10234 20',
      '20117 10',
      '99871 5',
      'ручка Cali 6',
      'завіса Otlav 2',
      '30520',
      '60015 0',
      'шт',
      '20117 5',
      '40112 3',
    ].join('\n'),
  ).lines;
  const outcomes = resolvePasteOutcomes(
    parsed,
    {
      codes: {
        10234: { state: 'found', product: product(10234) },
        20117: { state: 'found', product: product(20117) },
        99871: { state: 'missing' },
        30520: { state: 'found', product: product(30520) },
        60015: { state: 'found', product: product(60015) },
        40112: { state: 'found', product: product(40112, { inStock: false }) },
      },
      names: {
        'ручка Cali': { state: 'found', products: [product(10277), product(10279)] },
        'завіса Otlav': { state: 'found', products: [product(30533)] },
      },
    },
    mode,
  );
  const kinds = outcomes.map((outcome) => outcome.kind);

  it('gives every line exactly one outcome', () => {
    expect(kinds).toEqual([
      'recognised',
      'recognised',
      'not-found',
      'ambiguous',
      'recognised',
      'quantity-assumed',
      'bad-quantity',
      'unreadable',
      'merged',
      'recognised-unavailable',
    ]);
  });

  it('offers up to five choices for an ambiguous name', () => {
    expect(outcomes[3]).toMatchObject({
      kind: 'ambiguous',
      quantity: 6,
      choices: [{ code: 10277 }, { code: 10279 }],
    });
  });

  it('keeps the product and quantity for lines that can be added', () => {
    expect(outcomes[4]).toMatchObject({
      kind: 'recognised',
      product: { code: 30533 },
      quantity: 2,
    });
    expect(outcomes[8]).toMatchObject({
      kind: 'merged',
      product: { code: 20117 },
      quantity: 5,
      mergedInto: 2,
    });
  });

  it('marks a failed lookup as not found with a retry hint', () => {
    const [outcome] = resolvePasteOutcomes(
      parsePastedList('555 1').lines,
      { codes: { 555: { state: 'failed' } }, names: {} },
      mode,
    );
    expect(outcome).toMatchObject({ kind: 'not-found', failed: true });
  });
});
