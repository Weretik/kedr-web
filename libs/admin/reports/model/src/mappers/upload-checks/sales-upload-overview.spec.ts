import { describe, expect, it } from 'vitest';

import { salesUploadChecks, salesUploadFigures } from './sales-upload-overview';

import type { SalesMonth } from '../../entities/sales/sales-month';

const month = (value: string, extra: Partial<SalesMonth> = {}): SalesMonth => ({
  month: value,
  periodFrom: value,
  periodTo: `${value.slice(0, 8)}28`,
  isWholeMonth: true,
  sourceName: 'Sale Kedr.xlsx',
  uploadedAt: '2026-12-17T10:00:00Z',
  lines: 100,
  buyers: 10,
  quantity: 1000,
  dollars: 1000,
  namesWithoutCode: 0,
  ...extra,
});

/** January 2025 – a running December 2026; names without a pair in two months of 2025. */
const months = Array.from({ length: 24 }, (_value, index) => {
  const year = 2025 + Math.floor(index / 12);
  const value = `${year}-${String((index % 12) + 1).padStart(2, '0')}-01`;
  if (value === '2026-12-01')
    return month(value, { isWholeMonth: false, periodTo: '2026-12-16', dollars: 500 });
  if (value === '2025-03-01' || value === '2025-04-01')
    return month(value, { namesWithoutCode: 20 });
  return month(value);
});

describe('salesUploadFigures', () => {
  it('builds «Завантажено», «Неповний місяць», «Назв без пари» and the turnover of 12 whole months', () => {
    expect(salesUploadFigures(months)).toEqual([
      {
        label: 'Завантажено',
        value: '24 міс',
        note: 'січень 2025 – грудень 2026',
        tone: 'neutral',
        link: null,
      },
      {
        label: 'Неповний місяць',
        value: 'грудень',
        note: 'по 16 грудня, в аналізі блідий',
        tone: 'neutral',
        link: null,
      },
      {
        label: 'Назв без пари',
        value: '40',
        note: 'у 2 місяцях 2025 — не потраплять у прогноз',
        tone: 'bad',
        link: { to: 'matching', label: 'Зіставити' },
      },
      {
        label: 'Оборот за 12 міс',
        value: '12\u202f000 $',
        note: 'грудень 2025 – листопад 2026',
        tone: 'neutral',
        link: null,
      },
    ]);
  });

  it('keeps the names card calm when every name is found and counts fewer whole months', () => {
    const figures = salesUploadFigures([month('2026-10-01'), month('2026-11-01')]);
    expect(figures[2]).toEqual({
      label: 'Назв без пари',
      value: '0',
      note: 'усі назви знайдені',
      tone: 'neutral',
      link: null,
    });
    expect(figures[3]).toMatchObject({ label: 'Оборот за 2 міс', value: '2\u202f000 $' });
  });

  it('has no figures without months', () => {
    expect(salesUploadFigures([])).toEqual([]);
  });
});

describe('salesUploadChecks', () => {
  it('lists only what needs an action: names without a pair and the running month', () => {
    expect(salesUploadChecks(months)).toEqual([
      {
        tone: 'bad',
        title: '40 назв без пари',
        text: 'У 2 місяцях 2025. Їх продажі не йдуть у прогноз, доки не зіставите.',
        link: { to: 'matching', label: 'Зіставити' },
      },
      {
        tone: 'warn',
        title: 'Грудень 2026 неповний',
        text: 'Дозавантажте після 31 грудня — місяць заміниться.',
        link: null,
      },
    ]);
  });

  it('is empty when nothing needs a look', () => {
    expect(salesUploadChecks([month('2026-11-01')])).toEqual([]);
  });
});
