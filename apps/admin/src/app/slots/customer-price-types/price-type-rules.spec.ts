import { priceTypeRuleLines } from './price-type-rules';

const rule = (categoryId: number, categoryName: string) => ({
  categoryId,
  categoryName,
  priceTypeId: 4,
  priceTypeName: '*ОПТ $',
  priceTypeCurrency: 'USD' as const,
});

describe('priceTypeRuleLines', () => {
  it('puts the rules this order uses first and shows up to four rules without folding', () => {
    const result = priceTypeRuleLines([rule(1, 'Замки'), rule(2, 'Завіси'), rule(3, 'Ручки')], {
      defaultCount: 0,
      byCategory: { 3: 2 },
    });

    expect(result.shown.map((line) => [line.categoryName, line.used])).toEqual([
      ['Ручки', 2],
      ['Завіси', 0],
      ['Замки', 0],
    ]);
    expect(result.folded).toEqual([]);
  });

  it('folds the unused rules when there are more than four', () => {
    const rules = [rule(1, 'А'), rule(2, 'Б'), rule(3, 'В'), rule(4, 'Г'), rule(5, 'Д')];

    const result = priceTypeRuleLines(rules, { defaultCount: 1, byCategory: { 5: 1 } });

    expect(result.shown.map((line) => line.categoryName)).toEqual(['Д']);
    expect(result.folded.map((line) => line.categoryName)).toEqual(['А', 'Б', 'В', 'Г']);
  });
});
