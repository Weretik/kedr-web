import { describe, expect, it } from 'vitest';

import { periodLink, periodParams, readPeriod } from './period-params';

import type { SalesMonth } from '../../entities/sales/sales-month';

const stored = (month: string, isWholeMonth = true): SalesMonth => ({
  month,
  periodFrom: month,
  periodTo: month,
  isWholeMonth,
  sourceName: 'x.xlsx',
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 1,
  buyers: 0,
  quantity: 0,
  dollars: 0,
  namesWithoutCode: 0,
});
const months = [
  stored('2025-11-01'),
  stored('2025-12-01'),
  stored('2026-01-01'),
  stored('2026-10-01'),
  stored('2026-11-01'),
  stored('2026-12-01', false),
];
const address = (search: string) => new URLSearchParams(search);

describe('readPeriod', () => {
  it('opens the newest whole month by default', () => {
    expect(readPeriod(address(''), months)).toEqual({
      kind: 'month',
      year: 2026,
      from: '2026-11-01',
      to: '2026-11-01',
    });
  });

  it('opens January to the newest whole month of the newest year for «За рік»', () => {
    expect(readPeriod(address('period=year'), months)).toEqual({
      kind: 'year',
      year: 2026,
      from: '2026-01-01',
      to: '2026-11-01',
    });
    expect(readPeriod(address(''), months, 'year')?.kind).toBe('year');
  });

  it('keeps a stored month, even a running one, and a stored year range', () => {
    expect(readPeriod(address('month=2026-12-01'), months)?.to).toBe('2026-12-01');
    expect(
      readPeriod(address('period=year&year=2025&from=2025-11-01&to=2025-12-01'), months),
    ).toEqual({ kind: 'year', year: 2025, from: '2025-11-01', to: '2025-12-01' });
  });

  it('falls back when the address names a month that is not stored or a broken range', () => {
    expect(readPeriod(address('month=2024-01-01'), months)?.to).toBe('2026-11-01');
    expect(
      readPeriod(address('period=year&year=2026&from=2026-11-01&to=2026-10-01'), months),
    ).toEqual({ kind: 'year', year: 2026, from: '2026-01-01', to: '2026-10-01' });
    expect(readPeriod(address('period=year&year=2019'), months)?.year).toBe(2026);
  });

  it('takes December as the end of a past year', () => {
    expect(readPeriod(address('period=year&year=2025'), months)).toEqual({
      kind: 'year',
      year: 2025,
      from: '2025-01-01',
      to: '2025-12-01',
    });
  });

  it('gives nothing without stored months', () => {
    expect(readPeriod(address(''), [])).toBeNull();
  });
});

describe('period links', () => {
  it('writes the period into the address', () => {
    expect(
      periodParams({ kind: 'month', year: 2026, from: '2026-11-01', to: '2026-11-01' }),
    ).toEqual({ period: 'month', month: '2026-11-01' });
    expect(
      periodParams({ kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' }),
    ).toEqual({ period: 'year', year: '2026', from: '2026-01-01', to: '2026-11-01' });
  });

  it('carries the period and extra values to another page', () => {
    expect(
      periodLink(
        '/reports/buyer-flow',
        { kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' },
        { group: 'lost' },
      ),
    ).toBe('/reports/buyer-flow?period=year&year=2026&from=2026-01-01&to=2026-11-01&group=lost');
  });
});
