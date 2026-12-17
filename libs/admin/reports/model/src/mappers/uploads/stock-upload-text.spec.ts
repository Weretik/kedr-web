import { stockUploadText } from './stock-upload-text';

const result = {
  months: [
    { month: '2026-11-01', isPartial: false, replaced: true, rows: 1150 },
    { month: '2026-12-01', isPartial: true, replaced: false, rows: 1140 },
  ],
  rows: 2290,
  codes: 1236,
  newCodes: 4,
  negativeRows: 0,
  skippedRows: 1,
  skippedExamples: ['рядок 12: немає коду'],
};

describe('stockUploadText', () => {
  it('says what was stored and only the remarks worth a look', () => {
    expect(stockUploadText(result)).toEqual({
      title: 'Завантажено 2 вкладки, 2\u00a0290 рядків, 1\u00a0236 кодів.',
      remarks: [
        'Останній місяць неповний — його показуємо блідим.',
        'Нових кодів: 4.',
        'Пропущено 1 рядок: рядок 12: немає коду',
      ],
    });
  });
});
