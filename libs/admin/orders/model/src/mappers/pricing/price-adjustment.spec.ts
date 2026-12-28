import {
  adjustedLine,
  adjustedPriceIssue,
  formatPriceAdjustment,
  parsePriceAdjustment,
  priceAdjustmentTone,
} from './price-adjustment';

describe('price adjustment', () => {
  it('reads discounts, markups, commas and empty input', () => {
    expect(parsePriceAdjustment('-50')).toEqual({ value: -50 });
    expect(parsePriceAdjustment('+50')).toEqual({ value: 50 });
    expect(parsePriceAdjustment('12,5')).toEqual({ value: 12.5 });
    expect(parsePriceAdjustment(' ')).toEqual({ value: 0 });
    expect(parsePriceAdjustment('-')).toEqual({ value: 0 });
  });

  it('rejects text, a third decimal and values above the limit', () => {
    expect(parsePriceAdjustment('abc')).toHaveProperty('error');
    expect(parsePriceAdjustment('1.005')).toHaveProperty('error');
    expect(parsePriceAdjustment('1000000.01')).toHaveProperty('error');
  });

  it('asks for the amount in the currency of the line', () => {
    expect(parsePriceAdjustment('abc', 'UAH')).toEqual({
      error: 'Вкажіть суму в гривнях, до двох знаків після коми.',
    });
    expect(parsePriceAdjustment('abc', 'USD')).toEqual({
      error: 'Вкажіть суму в доларах, до двох знаків після коми.',
    });
  });

  it('names the tone and formats the sign', () => {
    expect(priceAdjustmentTone(-1)).toBe('discount');
    expect(priceAdjustmentTone(2)).toBe('markup');
    expect(priceAdjustmentTone(0)).toBe('none');
    expect(formatPriceAdjustment(-50, 'UAH')).toMatch(/^−50,00\s₴$/);
    expect(formatPriceAdjustment(10.5, 'USD')).toMatch(/^\+10,50\s\$$/);
    expect(formatPriceAdjustment(0, 'UAH')).toBe('—');
  });

  it('applies the adjustment per unit', () => {
    expect(adjustedLine(200, -50, 2)).toEqual({ unitPrice: 150, lineAmount: 300 });
    expect(adjustedLine(100, 10.5, 3)).toEqual({ unitPrice: 110.5, lineAmount: 331.5 });
  });

  it('keeps a discounted unit price at 1 UAH or more', () => {
    expect(adjustedPriceIssue(90, -89, 'UAH')).toBeNull();
    expect(adjustedPriceIssue(90, -91, 'UAH')).toMatch(
      /щонайменше 1,00\s₴ за шт\. Найбільша знижка — 89,00\s₴/,
    );
    expect(adjustedPriceIssue(0.5, -0.1, 'UAH')).toMatch(/знижку застосувати не можна/);
    expect(adjustedPriceIssue(0.5, 0, 'UAH')).toBeNull();
    expect(adjustedPriceIssue(0.5, 10, 'UAH')).toBeNull();
  });

  it('keeps a discounted dollar price at 1 $ or more', () => {
    expect(adjustedPriceIssue(18.9, -17.9, 'USD')).toBeNull();
    expect(adjustedPriceIssue(18.9, -18.4, 'USD')).toMatch(
      /Ціна після знижки 0,50\s\$, а має бути щонайменше 1,00\s\$ за шт\. Найбільша знижка — 17,90\s\$/,
    );
  });
});
