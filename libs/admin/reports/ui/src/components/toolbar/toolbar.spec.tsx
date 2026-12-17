import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ReportToolbar } from './report-toolbar';
import { SearchField } from './search-field';
import { SubjectToggle } from './subject-toggle';

describe('ReportToolbar', () => {
  it('shows the settings in the panel, the note above it and the search on its own row', () => {
    const onSubject = vi.fn();
    render(
      <ReportToolbar
        note="Порівнюємо з листопадом 2025."
        search={<SearchField onChange={vi.fn()} value="" />}
      >
        <SubjectToggle onChange={onSubject} value="products" />
      </ReportToolbar>,
    );

    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(screen.getByText('Порівнюємо з листопадом 2025.')).toBeTruthy();
    expect(within(panel).queryByText('Порівнюємо з листопадом 2025.')).toBeNull();
    expect(within(panel).queryByRole('searchbox')).toBeNull();
    expect(screen.getByRole('searchbox', { name: 'Пошук' })).toBeTruthy();
    fireEvent.click(within(panel).getByRole('button', { name: 'Покупці' }));
    expect(onSubject).toHaveBeenCalledWith('buyers');
  });
});
