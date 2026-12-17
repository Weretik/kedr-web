import { describe, expect, it } from 'vitest';

import { namesWithoutCodeNote, namesWithoutCodeText, salesUploadText } from './sales-upload-text';

const result = {
  months: [
    {
      month: '2026-11-01',
      periodFrom: '2026-11-01',
      periodTo: '2026-11-30',
      replaced: true,
      lines: 11_279,
    },
    {
      month: '2026-12-01',
      periodFrom: '2026-12-01',
      periodTo: '2026-12-16',
      replaced: false,
      lines: 6583,
    },
  ],
  lines: 17_862,
  buyers: 512,
  products: 1400,
  unlinkedProducts: 3,
  unlinkedBuyers: 2,
  skippedRows: 1,
  skippedExamples: ['Вкладка «Грудень»: Рядок 9: не вдалося прочитати кількість.'],
};

describe('salesUploadText', () => {
  it('says what was stored and only the remarks worth a look', () => {
    expect(salesUploadText(result)).toEqual({
      title: 'Завантажено 2 вкладки, 17\u00a0862 рядки, 512 покупців.',
      remarks: [
        'Грудень 2026 неповний (по 16.12) — його показуємо блідим.',
        'Не звʼязано з довідником: товарів 3, покупців 2.',
        'Пропущено 1 рядок: Вкладка «Грудень»: Рядок 9: не вдалося прочитати кількість.',
      ],
    });
  });

  it('has no remarks for a clean file of whole months', () => {
    const clean = {
      ...result,
      months: [result.months[0]!],
      unlinkedProducts: 0,
      unlinkedBuyers: 0,
      skippedRows: 0,
      skippedExamples: [],
    };
    expect(salesUploadText(clean).remarks).toEqual([]);
  });
});

describe('namesWithoutCodeText', () => {
  it('names the sales names without a pair in Ukrainian plural', () => {
    expect(namesWithoutCodeText(1)).toBe('1 назва без пари');
    expect(namesWithoutCodeText(4)).toBe('4 назви без пари');
    expect(namesWithoutCodeText(20)).toBe('20 назв без пари');
  });
});

describe('namesWithoutCodeNote', () => {
  it('sums the names of every month that has some', () => {
    expect(
      namesWithoutCodeNote([
        { namesWithoutCode: 0 },
        { namesWithoutCode: 4 },
        { namesWithoutCode: 20 },
      ]),
    ).toBe(
      '24 назви без пари у 2 місяцях: їх немає ні в русі товарів, ні в довіднику, тож їхні продажі не потраплять у прогноз, доки не зіставите.',
    );
    expect(namesWithoutCodeNote([{ namesWithoutCode: 1 }])).toMatch(
      /^1 назва без пари в 1 місяці:/,
    );
  });

  it('says nothing when every name is found', () => {
    expect(namesWithoutCodeNote([{ namesWithoutCode: 0 }])).toBeNull();
  });
});
