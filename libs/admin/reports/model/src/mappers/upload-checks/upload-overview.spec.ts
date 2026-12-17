import { describe, expect, it } from 'vitest';

import { formatDayMonth, loadedFigure, runningFigure, uploadedMonths } from './upload-overview';

describe('uploadedMonths', () => {
  it('counts the stored months and names their range for the plate and the card', () => {
    const months = Array.from({ length: 24 }, (_value, index) => {
      const year = 2025 + Math.floor(index / 12);
      return `${year}-${String((index % 12) + 1).padStart(2, '0')}-01`;
    });

    expect(uploadedMonths(months.reverse())).toEqual({
      count: 24,
      plate: '24 місяці · січ 2025 – гру 2026',
      period: 'січень 2025 – грудень 2026',
    });
  });

  it('names the year once when every month is of one year', () => {
    expect(uploadedMonths(['2026-01-01', '2026-12-01', '2026-06-01'])).toEqual({
      count: 3,
      plate: '3 місяці · січ – гру 2026',
      period: 'січень – грудень 2026',
    });
    expect(uploadedMonths(['2026-12-01'])?.plate).toBe('1 місяць · гру 2026');
    expect(uploadedMonths(['2026-12-01'])?.period).toBe('грудень 2026');
  });

  it('is null without months', () => {
    expect(uploadedMonths([])).toBeNull();
  });
});

describe('formatDayMonth', () => {
  it('reads «16 грудня» from a date', () => {
    expect(formatDayMonth('2026-12-16')).toBe('16 грудня');
    expect(formatDayMonth('2026-02-01')).toBe('1 лютого');
  });
});

describe('loadedFigure', () => {
  it('says how many months are stored and which', () => {
    expect(loadedFigure(['2026-01-01', '2026-12-01'])).toEqual({
      label: 'Завантажено',
      value: '2 міс',
      note: 'січень – грудень 2026',
      tone: 'neutral',
      link: null,
    });
  });
});

describe('runningFigure', () => {
  it('names the running month, pale in the analysis', () => {
    expect(
      runningFigure([
        { month: '2026-11-01', periodTo: '2026-11-30', running: false },
        { month: '2026-12-01', periodTo: '2026-12-16', running: true },
      ]),
    ).toEqual({
      label: 'Неповний місяць',
      value: 'грудень',
      note: 'по 16 грудня, в аналізі блідий',
      tone: 'neutral',
      link: null,
    });
  });

  it('shows the newest month when every month is whole', () => {
    expect(
      runningFigure([
        { month: '2026-10-01', periodTo: '2026-10-31', running: false },
        { month: '2026-11-01', periodTo: '2026-11-30', running: false },
      ]),
    ).toMatchObject({
      label: 'Останній місяць',
      value: 'листопад',
      note: 'повний, по 30 листопада',
    });
  });
});
