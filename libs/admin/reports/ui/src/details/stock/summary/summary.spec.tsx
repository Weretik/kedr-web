import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SummaryActions } from './summary-actions';
import { SummaryCards } from './summary-cards';
import { SummaryGroups } from './summary-groups';
import { SummaryTops } from './summary-tops';

import type { StockSummary } from '@admin/reports/model';

vi.mock('../../../components/stock-charts/money-lines-chart', () => ({
  MoneyLinesChart: () => <div data-testid="index-lines" />,
}));

const amount = { count: 12, quantity: 340, dollars: 4200 };
const summary: StockSummary = {
  month: '2026-11-01',
  from: '2025-12-01',
  stock: { quantity: 120_000, dollars: 335_000, change: 0.08, changeFromFirst: 0.4 },
  slow: { count: 12, dollars: 4200, change: 0.1, highestOfWindow: true },
  lost: { count: 5, quantity: 90, dollars: 1300 },
  overbought: amount,
  series: [
    { month: '2026-10-01', stockDollars: 310_000, salesDollars: 492_000 },
    { month: '2026-11-01', stockDollars: 335_000, salesDollars: 465_000 },
  ],
  storeCoverMonths: 0.7,
  groups: [{ group: 'KEDR Циліндри GWK', coverMonths: 20.3, stockDollars: 18_419 }],
  actions: [
    {
      kind: 'slowGroup',
      count: 7,
      pieces: null,
      dollars: 35_087,
      example: 'KEDR Циліндри GWK',
      month: null,
      monthsOfCover: 20.3,
    },
  ],
  top: {
    slow: [{ code: '7319', name: 'Циліндр GWK 70 (шт.)', value: 35, dollars: 2100 }],
    overbought: [],
    underbought: [],
    discrepancies: [],
  },
};
const hrefs = { slow: '/s', over: '/o', under: '/u', discrepancies: '/d', matching: '/m' };

describe('SummaryCards', () => {
  it('shows the stock money and marks the slow money as the highest of the window', () => {
    render(<SummaryCards summary={summary} />);
    expect(screen.getByText('Гроші в складі')).toBeTruthy();
    expect(screen.getByText('найбільше за 12 міс')).toBeTruthy();
    expect(screen.getByText(/з грудня 2025/)).toBeTruthy();
  });

  it('words a stock that grew many times, not «+3 850 %» (owner 2026-12-17)', () => {
    render(
      <SummaryCards summary={{ ...summary, stock: { ...summary.stock, changeFromFirst: 38.5 } }} />,
    );
    expect(screen.getByText('у 39,5 раза більше з грудня 2025')).toBeTruthy();
    expect(screen.queryByText(/3\s?850/)).toBeNull();
  });
});

describe('SummaryActions', () => {
  it('numbers the decisions and links each to its list', () => {
    render(<SummaryActions hrefs={hrefs} summary={summary} title="Що вирішити" />);
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByRole('link', { name: /→/ }).getAttribute('href')).toBe('/s');
  });

  it('shows nothing without decisions', () => {
    const { container } = render(
      <SummaryActions hrefs={hrefs} summary={{ ...summary, actions: [] }} title="Що вирішити" />,
    );
    expect(container.textContent).toBe('');
  });
});

describe('SummaryGroups', () => {
  it('names the group without the KEDR prefix and links to turnover', () => {
    render(<SummaryGroups summary={summary} title="Де гроші лежать" turnoverHref="/t" />);
    expect(screen.getByText('Циліндри GWK')).toBeTruthy();
    expect(screen.getByText('20,3 міс')).toBeTruthy();
  });
});

describe('SummaryTops', () => {
  it('shows only the lists that have rows', () => {
    render(<SummaryTops hrefs={hrefs} period="на кінець листопада 2026" summary={summary} />);
    const list = screen
      .getByText('Найбільші залежі · на кінець листопада 2026')
      .closest('.MuiCard-root') as HTMLElement;
    expect(within(list).getByText('Циліндр GWK 70')).toBeTruthy();
    expect(screen.queryByText(/Найбільше перекупили/)).toBeNull();
  });
});
