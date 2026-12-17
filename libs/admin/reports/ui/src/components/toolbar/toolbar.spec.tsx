import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MoreFilters } from './more-filters';
import { ReportToolbar } from './report-toolbar';
import { SubjectToggle } from './subject-toggle';
import { ToolbarPlate } from './toolbar-plate';

describe('ReportToolbar', () => {
  it('holds every control of the page in one panel with the plate on the right', () => {
    const onSubject = vi.fn();
    render(
      <ReportToolbar plate={<ToolbarPlate>останні 12 місяців</ToolbarPlate>}>
        <SubjectToggle onChange={onSubject} value="products" />
      </ReportToolbar>,
    );

    expect(screen.getByRole('region', { name: 'Налаштування звіту' })).toBeTruthy();
    expect(screen.getByText('останні 12 місяців')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));
    expect(onSubject).toHaveBeenCalledWith('buyers');
  });
});

describe('MoreFilters', () => {
  it('hides the rare settings under «Ще» and resets them', () => {
    const onReset = vi.fn();
    render(
      <MoreFilters changed onReset={onReset}>
        <span>Поріг</span>
      </MoreFilters>,
    );

    expect(screen.queryByText('Поріг')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Ще' }));
    expect(screen.getByText('Поріг')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Скинути' }));
    expect(onReset).toHaveBeenCalled();
  });
});
