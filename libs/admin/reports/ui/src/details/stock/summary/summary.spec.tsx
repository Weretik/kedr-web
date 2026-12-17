import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SummaryActions } from './summary-actions';
import { SummaryCards } from './summary-cards';
import { SummaryGroups } from './summary-groups';
import { SummaryTops } from './summary-tops';

import type { StockSummary } from '@admin/reports/model';

vi.mock('../../../components/stock-charts/index-lines-chart', () => ({
  IndexLinesChart: () => <div data-testid="index-lines" />,
}));

const amount = { count: 12, quantity: 340, dollars: 4200 };
const summary: StockSummary = {
  month: '2026-11-01',
  stock: { quantity: 120_000, dollars: 335_000, change: 0.08, changeSinceJanuary: 0.4 },
  slow: { ...amount, change: 0.1, highestOfYear: true },
  lost: { count: 5, quantity: 90, dollars: 1300 },
  overbought: amount,
  discrepancies: { count: 233, quantity: 900 },
  series: [
    { month: '2026-10-01', stockDollars: 310_000, salesDollars: 492_000, slowDollars: 30_000 },
    { month: '2026-11-01', stockDollars: 335_000, salesDollars: 465_000, slowDollars: 33_000 },
  ],
  days: { now: 21, before: 18 },
  storeCoverMonths: 0.7,
  groups: [{ group: 'KEDR Циліндри GWK', coverMonths: 20.3, stockDollars: 18_419 }],
  actions: [
    { kind: 'stopBuying', count: 7, dollars: 35_087, example: null, months: null, quantity: null },
  ],
  top: {
    slow: [{ code: '7319', name: 'Циліндр GWK 70 (шт.)', value: 2100 }],
    overbought: [],
    underbought: [],
    discrepancies: [],
  },
};
const hrefs = { slow: '/s', over: '/o', under: '/u', discrepancies: '/d' };

describe('SummaryCards', () => {
  it('shows the stock money and marks the slow money as the highest of the year', () => {
    render(<SummaryCards summary={summary} />);
    expect(screen.getByText('Гроші в складі')).toBeTruthy();
    expect(screen.getByText('найбільше за рік')).toBeTruthy();
    expect(screen.getByText(/з січня/)).toBeTruthy();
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
