import { formatMoney, formatSignedMoney } from './format-money';

/** Intl puts a non-breaking space between groups and before the sign; compare with plain spaces. */
const plain = (text: string) => text.replace(/[  ]/g, ' ');

describe('formatMoney', () => {
  it('formats hryvnias with the ₴ sign after the amount', () => {
    expect(plain(formatMoney(1250, 'UAH'))).toBe('1 250,00 ₴');
  });

  it('formats dollars with the $ sign, not the USD code', () => {
    expect(plain(formatMoney(12.5, 'USD'))).toBe('12,50 $');
  });
});

describe('formatSignedMoney', () => {
  it('shows a discount with a minus and a markup with a plus in the given currency', () => {
    expect(plain(formatSignedMoney(-50, 'UAH'))).toBe('−50,00 ₴');
    expect(plain(formatSignedMoney(0.4, 'USD'))).toBe('+0,40 $');
  });

  it('shows zero as a dash', () => {
    expect(formatSignedMoney(0, 'USD')).toBe('—');
  });
});
