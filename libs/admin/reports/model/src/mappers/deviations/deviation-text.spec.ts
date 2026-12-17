import { describe, expect, it } from 'vitest';

import {
  describeItem,
  describeUsual,
  formatDeviationDifference,
  formatDeviationValue,
} from './deviation-text';

import type { DeviationItem } from '../../entities/sales/sales-deviations';

const spaces = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ');

const item: DeviationItem = {
  key: 'ручка',
  name: 'Ручка',
  code: '30014',
  subject: 'products',
  measure: 'turnover',
  base: 'usual',
  month: '2026-11-01',
  isWholeMonth: true,
  usual: 2450,
  current: 540,
  difference: -1910,
  differencePercent: -78,
  usualWholeMonth: 2450,
  mean: 2450,
  meanWholeMonth: 2450,
  months: [],
  parts: [
    { key: 'a', name: 'Арка Дім', usual: 820, current: 0, difference: -820 },
    { key: 'b', name: 'ФОП Мельник', usual: 610, current: 0, difference: -610 },
    { key: 'c', name: 'ОРІОН', usual: 0, current: 50, difference: 50 },
  ],
  othersCount: 0,
  othersDifference: 0,
};

describe('deviation text', () => {
  it('writes pieces or whole dollars', () => {
    expect(formatDeviationValue(12, 'quantity')).toBe('12');
    expect(spaces(formatDeviationValue(1440.6, 'turnover'))).toBe('1 441 $');
  });

  it('signs the difference', () => {
    expect(spaces(formatDeviationDifference(-60, 'turnover'))).toBe('−60 $');
    expect(formatDeviationDifference(5, 'quantity')).toBe('+5');
    expect(formatDeviationDifference(0, 'quantity')).toBe('0');
  });

  it('names the compared months or last year', () => {
    const lines = describeUsual(['2026-09-01', '2026-10-01'], 30);
    expect(lines[0]).toContain(
      'Беремо 2 інших завантажених місяців (Вересень 2026 – Жовтень 2026)',
    );
    expect(lines[1]).toBe(
      'Провисання — цього місяця продали на 30 % і більше менше, ніж зазвичай.',
    );
    expect(lines[lines.length - 1]).toBe('Гривневі продажі не рахуємо: оборот лише в доларах.');
    expect(describeUsual(['2025-11-01'], 30, 'lastYear')[0]).toContain('Листопад 2025');
  });

  it('says how far from usual and who made it', () => {
    expect(spaces(describeItem(item))).toBe(
      'Продали на 1 910 $ менше звичайного (78 %). Найбільше просіли покупці: Арка Дім, ФОП Мельник.',
    );
    expect(spaces(describeItem({ ...item, subject: 'buyers', base: 'lastYear', parts: [] }))).toBe(
      'Продали на 1 910 $ менше ніж минулого року (78 %).',
    );
  });
});
