import { describe, expect, it } from 'vitest';

import { salesTurnoverYears } from './sales-turnover-years';

import type { SalesMonth } from '../../entities/sales/sales-month';

const month = (value: string, dollars: number, isWholeMonth = true): SalesMonth => ({
  month: value,
  periodFrom: value,
  periodTo: value,
  isWholeMonth,
  sourceName: 'Sale Kedr.xlsx',
  uploadedAt: '2026-12-17T10:00:00Z',
  lines: 1,
  buyers: 1,
  quantity: 1,
  dollars,
  namesWithoutCode: 0,
});

describe('salesTurnoverYears', () => {
  it('puts the newest year next to the year before, the running month apart', () => {
    const data = salesTurnoverYears([
      month('2026-12-01', 232_832, false),
      month('2026-01-01', 367_361),
      month('2025-12-01', 361_496),
      month('2025-01-01', 480_000),
    ]);

    expect(data?.year).toBe(2026);
    expect(data?.labels).toHaveLength(12);
    expect(data?.labels[0]).toBe('січ');
    expect(data?.current[0]).toBe(367_361);
    expect(data?.current[11]).toBeNull();
    expect(data?.running[11]).toBe(232_832);
    expect(data?.running[0]).toBeNull();
    expect(data?.lastYear[0]).toBe(480_000);
    expect(data?.lastYear[11]).toBe(361_496);
    expect(data?.lastYear[5]).toBeNull();
    expect(data?.hasLastYear).toBe(true);
    expect(data?.hasRunning).toBe(true);
    expect(data?.runningMonth).toBe('2026-12-01');
  });

  it('has nothing to draw without months', () => {
    expect(salesTurnoverYears([])).toBeNull();
  });
});
