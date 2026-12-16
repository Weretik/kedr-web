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
    expect(describeUsual(['2026-09-01', '2026-10-01'], 30)).toEqual([
      '«Зазвичай» — скільки товару в середньому продають за місяць. Беремо 2 інших завантажених місяців (Вересень 2026 – Жовтень 2026); місяць без продажів рахуємо як 0, неповний місяць перераховуємо на повний.',
      'Провисання — цього місяця продали на 30 % і більше менше, ніж зазвичай.',
      'Понаднормові продажі — цього місяця продали на 30 % і більше більше, ніж зазвичай.',
      'Рідкісні — товари, що продавались менше ніж у половині цих місяців: їх не порівнюємо з порогом.',
    ]);
    expect(describeUsual([], 40)[1]).toBe(
      'Провисання — цього місяця продали на 40 % і більше менше, ніж зазвичай.',
    );
  });
});
