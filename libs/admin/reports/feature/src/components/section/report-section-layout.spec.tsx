import { ReportToolbar } from '@admin/reports/ui';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation, useRoutes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { ReportSectionLayout } from './report-section-layout';
import { reportSections } from '../../model/report-sections';

vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));

function Report({ name }: { name: string }) {
  const { search } = useLocation();
  return (
    <>
      <ReportToolbar search={<input aria-label="Пошук" />}>
        <button type="button">Місяць</button>
      </ReportToolbar>
      <p>{`${name}${search}`}</p>
    </>
  );
}

function Pages() {
  return useRoutes([
    {
      element: <ReportSectionLayout section={reportSections.stock} />,
      children: [
        { path: '/reports/stock/summary', element: <Report name="summary" /> },
        { path: '/reports/stock/slow', element: <Report name="slow" /> },
      ],
    },
  ]);
}

const show = (address: string) =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <Pages />
    </MemoryRouter>,
  );

describe('ReportSectionLayout', () => {
  it('shows the section title and marks the open report (SC-27)', () => {
    show('/reports/stock/slow');
    expect(screen.getByRole('heading', { level: 1, name: 'Аналіз складу' })).toBeTruthy();
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
      'Підсумок',
      'Залежі',
      'Закупки',
      'Що закупити',
      'Оборотність',
      'Розбіжності',
    ]);
    expect(screen.getByRole('tab', { selected: true }).textContent).toBe('Залежі');
  });

  it('opens another report, keeps the month and the same tab row (SC-28)', () => {
    show('/reports/stock/slow?month=2026-10-01&mode=overYear');
    const tab = screen.getByRole('tab', { name: 'Підсумок' });
    fireEvent.click(tab);
    expect(screen.getByText('summary?month=2026-10-01')).toBeTruthy();
    expect(screen.getByRole('tab', { selected: true })).toBe(tab);
  });

  it('puts the settings into the card with the tabs and leaves the search in the page (SC-29)', () => {
    show('/reports/stock/slow');
    const card = screen.getByRole('tablist').closest<HTMLElement>('.MuiCard-root');
    expect(card).toBeTruthy();
    const inCard = within(card as HTMLElement);
    expect(inCard.getByRole('region', { name: 'Налаштування звіту' })).toBeTruthy();
    expect(inCard.getByRole('button', { name: 'Місяць' })).toBeTruthy();
    expect(inCard.queryByLabelText('Пошук')).toBeNull();
    expect(screen.getByLabelText('Пошук')).toBeTruthy();
  });
});
