import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SalesMonthsList } from './sales-months-list';

const month = (value: string, isWholeMonth: boolean) => ({
  month: value,
  periodFrom: value,
  periodTo: isWholeMonth ? '2026-11-30' : '2026-12-16',
  isWholeMonth,
  sourceName: `${value}.xlsx`,
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 10,
});

describe('SalesMonthsList', () => {
  it('lists the newest month first and marks a month still running', () => {
    render(<SalesMonthsList months={[month('2026-11-01', true), month('2026-12-01', false)]} />);

    const rows = screen.getAllByRole('row');
    expect(rows[1]?.textContent).toContain('Грудень 2026');
    expect(rows[2]?.textContent).toContain('Листопад 2026');
    expect(screen.getAllByText('Місяць ще не повний')).toHaveLength(1);
  });

  it('asks for the first upload while there is nothing', () => {
    render(<SalesMonthsList months={[]} />);

    expect(screen.getByText('Ще немає жодного місяця. Завантажте звіт 1С.')).toBeTruthy();
  });
});
