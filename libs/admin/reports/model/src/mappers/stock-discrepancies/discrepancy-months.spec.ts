import { describe, expect, it } from 'vitest';

import { discrepancyMonths } from './discrepancy-months';

const peak = { month: '2025-01-01', count: 12, share: 100 };

describe('discrepancyMonths', () => {
  it('hides the chart and the peak when only the first stored month is in the window', () => {
    const view = discrepancyMonths({
      to: '2025-01-01',
      byMonth: [{ month: '2025-01-01', count: 12 }],
      peak,
    });
    expect(view).toEqual({
      months: [{ month: '2025-01-01', count: 12 }],
      showChart: false,
      peak: null,
    });
  });

  it('shows the stored months up to the chosen one with the peak', () => {
    const view = discrepancyMonths({
      to: '2025-02-01',
      byMonth: [
        { month: '2025-02-01', count: 5 },
        { month: '2025-01-01', count: 12 },
      ],
      peak: { ...peak, share: 70 },
    });
    expect(view.showChart).toBe(true);
    expect(view.months.map((item) => item.month)).toEqual(['2025-01-01', '2025-02-01']);
    expect(view.peak).toEqual({ ...peak, share: 70 });
  });

  it('keeps only the twelve months up to the chosen one', () => {
    const byMonth = Array.from({ length: 15 }, (_, index) => ({
      month: `${2025 + Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}-01`,
      count: index,
    }));
    const view = discrepancyMonths({ to: '2026-02-01', byMonth, peak: null });
    expect(view.months).toHaveLength(12);
    expect(view.months[0]?.month).toBe('2025-03-01');
    expect(view.months[11]?.month).toBe('2026-02-01');
  });

  it('drops a peak outside the window', () => {
    const view = discrepancyMonths({
      to: '2026-02-01',
      byMonth: [
        { month: '2026-01-01', count: 1 },
        { month: '2026-02-01', count: 2 },
      ],
      peak,
    });
    expect(view.peak).toBeNull();
  });
});
