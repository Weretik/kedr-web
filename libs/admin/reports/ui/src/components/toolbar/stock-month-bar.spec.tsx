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
  it('shows no plate for a whole month and a note for the running one (owner 2026-12-17)', () => {
    const { rerender } = render(
      <StockMonthBar month="2026-11-01" months={months} onChange={vi.fn()} />,
    );
    expect(screen.getByRole('combobox', { name: 'Місяць' }).textContent).toBe('Листопад');
    expect(screen.queryByText(/На кінець/)).toBeNull();
    rerender(<StockMonthBar month="2026-12-01" months={months} onChange={vi.fn()} />);
    expect(screen.getByText(/Грудень ще не закінчився/)).toBeTruthy();
  });

  it('keeps the settings in the panel and the search under it', () => {
    render(
      <StockMonthBar
        month="2026-11-01"
        months={months}
        onChange={vi.fn()}
        search={<input aria-label="Пошук" type="search" />}
      >
        <span>Група</span>
      </StockMonthBar>,
    );
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).getByRole('combobox', { name: 'Місяць' })).toBeTruthy();
    expect(within(panel).getByText('Група')).toBeTruthy();
    expect(within(panel).queryByRole('searchbox', { name: 'Пошук' })).toBeNull();
  });

  it('keeps the calendar month when the year changes', () => {
    const onChange = vi.fn();
    render(<StockMonthBar month="2026-11-01" months={months} onChange={onChange} />);
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Рік' }));
    fireEvent.click(within(screen.getByRole('listbox')).getByText('2025'));
    expect(onChange).toHaveBeenCalledWith('2025-11-01');
  });
});
