import { describe, expect, it } from 'vitest';

import { stockUploadChecks, stockUploadFigures } from './stock-upload-overview';

import type { StockMonth } from '../../entities/stock-data/stock-month';

const month = (value: string, extra: Partial<StockMonth> = {}): StockMonth => ({
  month: value,
  periodFrom: value,
  periodTo: `${value.slice(0, 8)}28`,
  isPartial: false,
  rows: 1100,
  codes: 1100,
  newCodes: 0,
  negativeRows: 0,
  skippedRows: 0,
  incoming: 9000,
  outgoing: 8000,
  endStock: 120_000,
  discrepancies: 0,
  startMismatches: 0,
  negativeExamples: [],
  ...extra,
});

const months = [
  month('2026-12-01', { isPartial: true, periodTo: '2026-12-17', negativeRows: 14, newCodes: 9 }),
  month('2026-02-01', { negativeRows: 3, newCodes: 260, startMismatches: 7 }),
  month('2026-01-01', { newCodes: 1100, startMismatches: null }),
];

describe('stockUploadFigures', () => {
  it('builds «Завантажено», «Неповний місяць», «Від’ємні рядки» and «Нових кодів»', () => {
    expect(stockUploadFigures(months)).toEqual([
      {
        label: 'Завантажено',
        value: '3 міс',
        note: 'січень – грудень 2026',
        tone: 'neutral',
        link: null,
      },
      {
        label: 'Неповний місяць',
        value: 'грудень',
        note: 'по 17 грудня, в аналізі блідий',
        tone: 'neutral',
        link: null,
      },
      {
        label: 'Від’ємні рядки',
        value: '17',
        note: 'повернення або виправлення документів',
        tone: 'bad',
        link: null,
      },
      {
        label: 'Нових кодів',
        value: '269',
        note: 'з’явились після січня',
        tone: 'neutral',
        link: { to: 'codes', label: 'Коди без товару' },
      },
    ]);
  });

  it('keeps the negative card calm without negative rows', () => {
    expect(stockUploadFigures([month('2026-11-01')])[2]).toMatchObject({
      value: '0',
      note: 'немає',
      tone: 'neutral',
    });
    expect(stockUploadFigures([month('2026-11-01')])[3]).toMatchObject({
      value: '0',
      note: 'порахуємо з другого місяця',
      link: null,
    });
  });
});

describe('stockUploadChecks', () => {
  it('lists negative rows, a start that is not the end before and the missing last year', () => {
    expect(stockUploadChecks(months)).toEqual([
      {
        tone: 'bad',
        title: '17 рядків з від’ємним приходом чи розходом',
        text: 'У 2 місяцях. Беруться як є, видно в «Розбіжностях».',
        link: { to: 'discrepancies', label: 'Розбіжності' },
      },
      {
        tone: 'bad',
        title: 'Лютий: 7 кодів, у яких початок ≠ кінцю січня',
        text: 'Перевірте документи за лютий в 1С.',
        link: null,
      },
      {
        tone: 'warn',
        title: 'Рух за 2025 не завантажено',
        text: 'З ним точніші залежі за 12 міс і прогноз.',
        link: null,
      },
    ]);
  });

  it('says «у всіх» when every month has negative rows and names the year of an older month', () => {
    const checks = stockUploadChecks([
      month('2025-12-01', { negativeRows: 1, startMismatches: null }),
      month('2026-01-01', { negativeRows: 1, startMismatches: 2 }),
    ]);
    expect(checks.map((check) => check.text)[0]).toBe(
      'У всіх 2 місяцях. Беруться як є, видно в «Розбіжностях».',
    );
    expect(checks[1]?.title).toBe('Січень 2026: 2 коди, у яких початок ≠ кінцю грудня');
    expect(checks).toHaveLength(2);
  });

  it('is empty when nothing needs a look', () => {
    expect(stockUploadChecks([month('2025-12-01'), month('2026-01-01')])).toEqual([]);
  });
});
