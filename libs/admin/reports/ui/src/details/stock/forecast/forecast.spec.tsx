import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ForecastCards } from './forecast-cards';
import { ForecastTable } from './forecast-table';
import { SeasonChart } from './season-chart';

import type { StockForecast } from '@admin/reports/model';

vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => <div aria-label={props.label} role="img" />,
}));

const row = {
  code: '7319',
  name: 'Циліндр GWK 70 (шт.)',
  group: null,
  stock: 12,
  average: 20.4,
  sameMonthLastYear: 25,
  forecast: [22, 24],
  daysOfStock: 18,
  buy: 34,
  dollars: 410,
};
const report: StockForecast = {
  month: '2026-11-01',
  basedFrom: '2025-12-01',
  basedTo: '2026-11-01',
  buy: { count: 40, quantity: 1200, dollars: 14_000 },
  seasonIndex: 1.12,
  nextIndexes: [1.2, 0.9],
  skipped: { toOrder: 3, slow: 4 },
  season: Array.from({ length: 12 }, () => 1),
  sales: [{ month: '2026-11-01', dollars: 465_000, isPartial: false }],
  items: [row],
  page: 1,
  pageSize: 50,
  total: 1,
};

describe('ForecastCards', () => {
  it('says how much to take for the buy month and the season of that month', () => {
    render(<ForecastCards report={report} />);
    expect(screen.getByText('Взяти до листопада')).toBeTruthy();
    expect(screen.getByText('+12 %')).toBeTruthy();
  });
});

describe('SeasonChart', () => {
  it('draws the season chart under its title', () => {
    render(<SeasonChart report={report} title="Сезонність" />);
    expect(screen.getByText('Сезонність')).toBeTruthy();
  });
});

describe('ForecastTable', () => {
  it('shows the forecast months and what to buy in green', () => {
    render(<ForecastTable forecastLabel="гру · січ" lastYearLabel="гру 2025" rows={[row]} />);
    expect(screen.getByLabelText('гру · січ: 22, 24')).toBeTruthy();
    expect(screen.getByText('34 шт')).toBeTruthy();
  });
});
