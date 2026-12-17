import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SlowCards } from './slow-cards';
import { SlowTable } from './slow-table';
import { SlowTrendChart } from './slow-trend-chart';

import type { SlowRow, StockSlow } from '@admin/reports/model';

const chart = vi.hoisted(() => vi.fn());
vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => {
    chart(props);
    return <div aria-label={props.label} role="img" />;
  },
}));

const amount = (count: number) => ({ count, quantity: count * 10, dollars: count * 100 });
const row: SlowRow = {
  code: '7319',
  name: 'Циліндр GWK 70 (шт.)',
  group: 'KEDR Циліндри',
  stock: 40,
  dollars: 2100,
  lastSale: '2026-02-01',
  monthsWithoutSales: 9,
  average: 0.5,
  median: 0.5,
  sales: [1, 0, 2, 0],
  lastBatch: null,
  incomingWithoutSales: false,
  coverMonths: null,
};
const report: StockSlow = {
  month: '2026-11-01',
  noSales3: amount(30),
  noSales6: amount(20),
  noSales12: amount(10),
  overYear: amount(5),
  trend: [
    { month: '2026-10-01', dollars: 30_000, count: 28 },
    { month: '2026-11-01', dollars: 33_000, count: 30 },
  ],
  usualDollars: 25_000,
  items: [row],
  page: 1,
  pageSize: 50,
  total: 1,
};

describe('SlowCards', () => {
  it('chooses the mode and the months by the card', () => {
    const onSelect = vi.fn();
    render(<SlowCards minMonths="3" mode="noSales" onSelect={onSelect} report={report} />);
    fireEvent.click(screen.getByText('Без продажів 12+ міс'));
    expect(onSelect).toHaveBeenCalledWith('noSales', '12');
  });
});

describe('SlowTrendChart', () => {
  it('marks the chosen month red and draws the usual line', () => {
    render(<SlowTrendChart report={report} title="Залежі по місяцях" />);
    const props = chart.mock.calls[0]?.[0];
    expect(props.bars[1].data).toEqual([null, 33_000]);
    expect(props.reference.value).toBe(25_000);
    expect(screen.getByText(/лис \+10/)).toBeTruthy();
  });
});

describe('SlowTable', () => {
  it('opens the product on a click and says when it last sold', () => {
    const onOpen = vi.fn();
    render(
      <SlowTable chosen={null} mode="noSales" month="2026-11-01" onOpen={onOpen} rows={[row]} />,
    );
    expect(screen.getByText('9 міс тому')).toBeTruthy();
    fireEvent.click(screen.getByText('Циліндр GWK 70'));
    expect(onOpen).toHaveBeenCalledWith(row);
  });

  it('says when nothing is found', () => {
    render(
      <SlowTable chosen={null} mode="noSales" month="2026-11-01" onOpen={vi.fn()} rows={[]} />,
    );
    expect(screen.getByText('Нічого не знайдено.')).toBeTruthy();
  });
});
