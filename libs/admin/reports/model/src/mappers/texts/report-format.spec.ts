import { describe, expect, it } from 'vitest';

import {
  formatAmount,
  formatAmounts,
  formatDollars,
  formatPercent,
  formatQuantity,
  formatReportPeriod,
  formatSalesMonth,
  formatShortMonth,
  formatSignedDollars,
  formatUploadedAt,
} from '../texts/report-format';

const spaces = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ');

describe('report format', () => {
  it('names a month in Ukrainian, long and short', () => {
    expect(formatSalesMonth('2026-12-01')).toBe('Грудень 2026');
    expect(formatShortMonth('2026-01-01')).toBe('січ 26');
  });

  it('writes a period as two dates', () => {
    expect(formatReportPeriod('2026-12-01', '2026-12-16')).toBe('01.12.2026 – 16.12.2026');
  });

  it('groups thousands and keeps up to three decimals of a quantity', () => {
    expect(spaces(formatQuantity(1400))).toBe('1 400');
    expect(spaces(formatQuantity(2.5))).toBe('2,5');
  });

  it('writes money with two decimals and the hryvnia as «грн»', () => {
    expect(spaces(formatAmount(1453.5, 'USD'))).toBe('1 453,50 USD');
    expect(spaces(formatAmount(200, 'UAH'))).toBe('200,00 грн');
  });

  it('lists each currency apart and shows a dash for no money', () => {
    expect(
      spaces(
        formatAmounts([
          { currency: 'USD', amount: 10 },
          { currency: 'UAH', amount: 5 },
        ]),
      ),
    ).toBe('10,00 USD · 5,00 грн');
    expect(formatAmounts([])).toBe('—');
  });

  it('signs a percent and shows a dash when there is nothing to compare with', () => {
    expect(formatPercent(35)).toBe('+35 %');
    expect(formatPercent(-40.5)).toBe('−40,5 %');
    expect(formatPercent(null)).toBe('—');
  });

  it('writes whole dollars with a narrow space and a sign when asked', () => {
    expect(formatDollars(12340)).toBe('12\u202f340 $');
    expect(formatDollars(-52000)).toBe('−52\u202f000 $');
    expect(formatSignedDollars(-52000)).toBe('−52\u202f000 $');
    expect(formatSignedDollars(96210.4)).toBe('+96\u202f210 $');
    expect(formatSignedDollars(0)).toBe('0 $');
  });

  it('writes the upload time in Kyiv', () => {
    expect(spaces(formatUploadedAt('2026-12-16T10:00:00Z'))).toContain('12:00');
  });
});

describe('formatMonthTitle', () => {
  it('names the month', async () => {
    const { formatMonthTitle } = await import('./report-format');
    expect(formatMonthTitle('2026-11-01')).toBe('Листопад');
  });
});
