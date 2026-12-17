import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StockSummaryPage } from './stock-summary-page';
import { answer, stockMonths, stockSummary } from '../../testing/stock-fixtures';

const api = vi.hoisted(() => ({ months: vi.fn(), groups: vi.fn(), summary: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
  useGetStockSummaryQuery: api.summary,
}));
vi.mock('@mui/x-charts/LineChart', () => ({ LineChart: () => null }));

const show = (address = '/reports/stock/summary') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <StockSummaryPage />
    </MemoryRouter>,
  );

describe('StockSummaryPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    api.months.mockReset().mockReturnValue(answer(stockMonths));
    api.groups.mockReset().mockReturnValue(answer([]));
    api.summary
      .mockReset()
      .mockImplementation((filter: { month: string }, options: { skip: boolean }) =>
        options.skip ? { isError: false } : answer(stockSummary(filter.month)),
      );
  });
  afterEach(() => vi.useRealTimers());

  it('opens the newest whole month and says the running one is not whole (SC-16)', () => {
    show();
    expect(api.summary).toHaveBeenLastCalledWith({ month: '2026-11-01' }, { skip: false });
    expect(screen.getByText('На кінець листопада 2026')).toBeTruthy();
    expect(screen.getByText('грудень ще не повний')).toBeTruthy();
    expect(screen.getByText('Що вирішити · на кінець листопада 2026')).toBeTruthy();
  });

  it('links a decision to its list for the same month (SC-17)', () => {
    show();
    const decisions = screen
      .getByText('Що вирішити · на кінець листопада 2026')
      .closest('.MuiCard-root') as HTMLElement;
    expect(within(decisions).getByRole('link').getAttribute('href')).toBe(
      '/reports/stock/slow?month=2026-11-01',
    );
  });

  it('takes the month from the address', () => {
    show('/reports/stock/summary?month=2026-10-01');
    expect(api.summary).toHaveBeenLastCalledWith({ month: '2026-10-01' }, { skip: false });
  });

  it('asks for the movement file when nothing is stored', () => {
    api.months.mockReturnValue(answer([]));
    show();
    expect(screen.getByText(/Завантажте файл у «Завантаження даних» → «Рух товарів»/)).toBeTruthy();
  });

  it('shows the error with «Повторити»', () => {
    const refetch = vi.fn();
    api.summary.mockReturnValue({ isError: true, error: { code: 'Network' }, refetch });
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });
});
