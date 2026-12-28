import { priceTypeSummary, priceTypeUsage } from './price-type-usage';

import type { LinePriceType } from './line-pricing';

const line = (priceType: LinePriceType | null) => ({ priceType });
const opt: LinePriceType = { id: 4, name: '*ОПТ $', ruleCategoryId: null };
const retail: LinePriceType = { id: 12, name: 'РОЗНИЦА $', ruleCategoryId: 20 };

describe('priceTypeSummary', () => {
  it('names one price type alone and several with their line counts, most used first', () => {
    expect(priceTypeSummary([line(opt), line(opt)])).toBe('*ОПТ $');
    expect(priceTypeSummary([line(retail), line(opt), line(opt)])).toBe(
      '*ОПТ $ — 2, РОЗНИЦА $ — 1',
    );
  });

  it('says nothing while no line knows its type, and names an unnamed type by its code', () => {
    expect(priceTypeSummary([line(null)])).toBeNull();
    expect(priceTypeSummary([line({ id: 7, name: null, ruleCategoryId: null })])).toBe('Тип 7');
  });
});

describe('priceTypeUsage', () => {
  it('counts the lines priced by the default type and by each category rule', () => {
    expect(priceTypeUsage([line(opt), line(retail), line(retail), line(null)])).toEqual({
      defaultCount: 1,
      byCategory: { 20: 2 },
    });
  });
});
