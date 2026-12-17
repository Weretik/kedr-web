import { describe, expect, it } from 'vitest';

import { summaryActionText } from './summary-actions';

import type { SummaryAction } from '../../entities/stock-analysis/stock-summary';

const action = (patch: Partial<SummaryAction>): SummaryAction => ({
  kind: 'slowGroup',
  count: 12,
  pieces: null,
  dollars: 18419,
  example: 'циліндри GWK GSM7000',
  month: null,
  monthsOfCover: 20,
  ...patch,
});

describe('summaryActionText', () => {
  it('words «не закуповувати» with the months of stock of the slowest group', () => {
    expect(summaryActionText(action({}))).toEqual({
      title: 'Не закуповувати циліндри GWK GSM7000',
      text: 'Запасу на 20 міс продажів.',
      figure: '18\u202f419 $',
      tone: 'bad',
      target: 'slow',
    });
    expect(summaryActionText(action({ monthsOfCover: null })).text).toBe(
      'Група лежить без продажів.',
    );
  });

  it('words the batches and the slow stock', () => {
    expect(
      summaryActionText(action({ kind: 'overbought', count: 136, example: 'KEDR PLK' })),
    ).toMatchObject({
      title: 'Зменшити партії: перекупили 136 товарів',
      text: 'Найбільше — KEDR PLK. Наступні партії — не більше 3 міс продажів.',
      target: 'over',
    });
    expect(
      summaryActionText(action({ kind: 'slowOverYear', count: 108, example: null })).text,
    ).toBe('108 товарів не продавались рік і більше.');
    expect(summaryActionText(action({ kind: 'slowMonths', count: 59 }))).toMatchObject({
      text: '59 товарів не продавались 3–12 міс. Запропонуйте тим, хто брав.',
      tone: 'warn',
    });
  });

  it('words the minimum, the data check and the names without a code', () => {
    const keep = summaryActionText(
      action({ kind: 'underbought', count: 30, example: 'KEDR PLK', pieces: 131, dollars: 2212 }),
    );
    expect(keep).toMatchObject({
      title: 'Тримати мінімум для 30 товарів, що закінчувались',
      text: 'Через нуль не продали ≈ 131 шт. Найбільше — KEDR PLK.',
      figure: '≈ 2\u202f212 $',
      target: 'under',
    });
    const check = summaryActionText(
      action({
        kind: 'discrepancies',
        count: 233,
        dollars: null,
        example: null,
        month: '2026-10-01',
      }),
    );
    expect(check).toMatchObject({
      text: 'У жовтні у 233 товарів розхід не дорівнює продажам.',
      figure: '233',
      tone: 'info',
      target: 'discrepancies',
    });
    const names = summaryActionText(
      action({ kind: 'namesWithoutCode', count: 53, dollars: 940, example: 'Ручка X' }),
    );
    expect(names).toMatchObject({
      title: 'Зіставити назви з продажів',
      text: '53 назви з продажів без коду 1С. Найбільше — Ручка X.',
      target: 'matching',
    });
  });
});
