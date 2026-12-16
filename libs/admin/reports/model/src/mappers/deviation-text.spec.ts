import { describe, expect, it } from 'vitest';

import { describeUsual, formatDeviationDifference, formatDeviationValue } from './deviation-text';

const spaces = (text: string) => text.replace(/[  ]/g, ' ');

describe('deviation text', () => {
  it('writes pieces or money in the row currency', () => {
    expect(formatDeviationValue(12, { currency: null }, 'quantity')).toBe('12');
    expect(spaces(formatDeviationValue(40, { currency: 'USD' }, 'turnover'))).toBe('40,00 USD');
  });

  it('signs the difference', () => {
    expect(
      spaces(formatDeviationDifference({ currency: 'USD', difference: -60 }, 'turnover')),
    ).toBe('−60,00 USD');
    expect(formatDeviationDifference({ currency: null, difference: 5 }, 'quantity')).toBe('+5');
    expect(formatDeviationDifference({ currency: null, difference: 0 }, 'quantity')).toBe('0');
  });

  it('names the compared months', () => {
    expect(describeUsual(['2026-09-01', '2026-10-01'], 30)).toBe(
      '«Зазвичай» — середнє за 2 попередніх місяців (Вересень 2026 – Жовтень 2026); поріг 30 %.',
    );
    expect(describeUsual([], 40)).toBe('«Зазвичай» — середнє за 0 попередніх місяців; поріг 40 %.');
  });
});
