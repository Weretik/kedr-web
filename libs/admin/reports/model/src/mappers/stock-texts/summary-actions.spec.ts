import { describe, expect, it } from 'vitest';

import { summaryActionText } from './summary-actions';

import type { SummaryAction } from '../../entities/stock-analysis/stock-summary';

const action = (patch: Partial<SummaryAction>): SummaryAction => ({
  kind: 'stopBuying',
  count: 1,
  dollars: 18419,
  example: 'циліндри GWK GSM7000',
  months: 20,
  quantity: null,
  ...patch,
});

describe('summaryActionText', () => {
  it('words «не закуповувати» with the months of stock', () => {
    expect(summaryActionText(action({}))).toEqual({
      title: 'Не закуповувати циліндри GWK GSM7000',
      text: 'Запасу на 20 місяців продажів.',
      figure: '18\u202f419 $',
      tone: 'bad',
      target: 'slow',
    });
  });

  it('words the batches, the slow stock, the minimum and the data check', () => {
    expect(summaryActionText(action({ kind: 'smallerBatches', count: 136 })).title).toBe(
      'Зменшити партії: перекупили 136 товарів',
    );
    const sell = summaryActionText(action({ kind: 'sellSlow', count: 167, months: 108 }));
    expect(sell.text).toBe(
      '108 товарів не продавались рік і більше, ще 59 — 3–12 міс. Запропонуйте тим, хто брав.',
    );
    const keep = summaryActionText(
      action({ kind: 'keepMinimum', count: 30, example: 'KEDR PLK', quantity: 131, dollars: 2212 }),
    );
    expect(keep).toMatchObject({
      title: 'Тримати мінімум для 30 товарів, що закінчувались',
      text: 'Наприклад, KEDR PLK — беруть 131 шт на місяць.',
      figure: '≈ 2\u202f212 $',
      target: 'under',
    });
    const check = summaryActionText(
      action({ kind: 'checkData', count: 233, dollars: null, quantity: 53, example: null }),
    );
    expect(check).toMatchObject({
      text: 'У 233 товарів розхід не дорівнює продажам. 53 назви з продажів не зіставлені.',
      figure: '233 + 53',
      tone: 'info',
      target: 'discrepancies',
    });
  });
});
