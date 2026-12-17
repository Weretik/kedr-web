import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { StockMonthBar } from './stock-month-bar';

import type { PeriodMonthOption } from '@admin/reports/model';

const months: PeriodMonthOption[] = [
  { month: '2025-11-01', isWholeMonth: true },
  { month: '2026-10-01', isWholeMonth: true },
  { month: '2026-11-01', isWholeMonth: true },
  { month: '2026-12-01', isWholeMonth: false },
];

describe('StockMonthBar', () => {
  it('names the end of the month and the running month', () => {
    render(<StockMonthBar month="2026-11-01" months={months} onChange={vi.fn()} />);
    expect(screen.getByRole('combobox', { name: 'Місяць' }).textContent).toBe('Листопад');
    expect(screen.getByText('На кінець листопада 2026')).toBeTruthy();
    expect(screen.getByText('грудень ще не повний')).toBeTruthy();
  });

  it('keeps the calendar month when the year changes', () => {
    const onChange = vi.fn();
    render(<StockMonthBar month="2026-11-01" months={months} onChange={onChange} />);
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Рік' }));
    fireEvent.click(within(screen.getByRole('listbox')).getByText('2025'));
    expect(onChange).toHaveBeenCalledWith('2025-11-01');
  });
});
