import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PeriodBar } from './period-bar';

import type { PeriodMonthOption, SalesPeriod } from '@admin/reports/model';

const months: PeriodMonthOption[] = [
  { month: '2025-11-01', isWholeMonth: true },
  { month: '2026-10-01', isWholeMonth: true },
  { month: '2026-11-01', isWholeMonth: true },
  { month: '2026-12-01', isWholeMonth: false },
];
const november: SalesPeriod = { kind: 'month', year: 2026, from: '2026-11-01', to: '2026-11-01' };

describe('PeriodBar', () => {
  it('shows the month and the year in the panel, what is compared above it and the search under it', () => {
    render(
      <PeriodBar
        months={months}
        onChange={vi.fn()}
        period={november}
        search={<input aria-label="Пошук" type="search" />}
      />,
    );

    expect(screen.getByRole('button', { name: 'За місяць' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(screen.getByRole('combobox', { name: 'Місяць' }).textContent).toBe('Листопад');
    expect(screen.getByRole('combobox', { name: 'Рік' }).textContent).toBe('2026');
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(screen.getByText('Порівнюємо з листопадом 2025.')).toBeTruthy();
    expect(within(panel).queryByText('Порівнюємо з листопадом 2025.')).toBeNull();
    expect(screen.queryByText('Листопад 2026')).toBeNull();
    expect(within(panel).queryByRole('searchbox')).toBeNull();
    expect(screen.getByRole('searchbox', { name: 'Пошук' })).toBeTruthy();
  });

  it('switches to the year from January to the newest whole month', () => {
    const onChange = vi.fn();
    render(<PeriodBar months={months} onChange={onChange} period={november} />);

    fireEvent.click(screen.getByRole('button', { name: 'За рік' }));

    expect(onChange).toHaveBeenCalledWith({
      kind: 'year',
      year: 2026,
      from: '2026-01-01',
      to: '2026-11-01',
    });
  });

  it('lists a running month as «(неповний)» and changes the range end', () => {
    const onChange = vi.fn();
    render(
      <PeriodBar
        hasLastYear={false}
        months={months}
        onChange={onChange}
        period={{ kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' }}
      />,
    );

    expect(screen.getByText('За 2025 рік даних немає, порівнювати нема з чим.')).toBeTruthy();
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'До' }));
    fireEvent.click(screen.getByRole('option', { name: 'Грудень (неповний)' }));

    expect(onChange).toHaveBeenCalledWith({
      kind: 'year',
      year: 2026,
      from: '2026-01-01',
      to: '2026-12-01',
    });
  });
});
