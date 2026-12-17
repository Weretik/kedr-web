import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ForecastCards } from './forecast-cards';
import { ForecastSeasonCard } from './forecast-season-card';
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
  median: 20.4,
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

describe('ForecastSeasonCard', () => {
  it('words the buy month and the next two against a usual month (owner 2026-12-17)', () => {
    render(
      <ForecastSeasonCard
        report={{ ...report, seasonIndex: 2.9, nextIndexes: [1.12, 0.7] }}
        title="Сезон закупки"
      />,
    );
    expect(screen.getByText('у 2,9 раза більше')).toBeTruthy();
    expect(screen.getByText('на 12 % більше')).toBeTruthy();
    expect(screen.getByText('на 30 % менше')).toBeTruthy();
    expect(screen.getByText('Листопад')).toBeTruthy();
    expect(screen.getByText('Січень')).toBeTruthy();
  });
});

describe('ForecastCards with a strong season', () => {
  it('words a big season change instead of «+190 %»', () => {
    render(<ForecastCards report={{ ...report, seasonIndex: 2.9 }} />);
    expect(screen.getByText('у 2,9 раза більше')).toBeTruthy();
    expect(screen.queryByText('+190 %')).toBeNull();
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
