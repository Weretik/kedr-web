import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ProductStockView } from './product-stock-view';

import type { StockProduct } from '@admin/reports/model';

const chart = vi.hoisted(() => vi.fn());
vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => {
    chart(props);
    return <div aria-label={props.label} role="img" />;
  },
}));

const months = Array.from({ length: 24 }, (_, index) => {
  const date = new Date(Date.UTC(2024, 11 + index, 1));
  return {
    month: date.toISOString().slice(0, 10),
    sold: index,
    incoming: 0,
    outgoing: index,
    endStock: 100 - index,
  };
});
const product: StockProduct = {
  code: '7319',
  name: 'Циліндр GWK 70',
  group: 'KEDR Циліндри',
  month: '2026-11-01',
  stock: 400,
  dollars: 4800,
  average: 20,
  median: 20,
  coverMonths: 20,
  status: 'overbought',
  lastSale: '2026-11-01',
  monthsWithoutSales: 0,
  lastBatch: { month: '2026-10-01', quantity: 380 },
  buyAfter: '2027-06-01',
  nextBatchMax: 60,
  keepMinimum: null,
  months,
  buyers: [{ name: 'Будмаркет', quantity: 120, lastMonth: '2026-11-01' }],
};

describe('ProductStockView', () => {
  it('names the period, the problem and the recommendation', () => {
    render(<ProductStockView product={product} />);
    expect(screen.getByText('Склад на кінець листопада 2026')).toBeTruthy();
    expect(screen.getByText('Перекупили.')).toBeTruthy();
    expect(screen.getByText(/Не закуповувати до червня 2027/)).toBeTruthy();
    expect(screen.getByText('Будмаркет')).toBeTruthy();
  });

  it('marks the last batch on the chart and keeps the older year pale', () => {
    render(<ProductStockView product={product} />);
    const props = chart.mock.calls[chart.mock.calls.length - 1]?.[0];
    expect(props.marks[0].text).toBe('+380 шт');
    expect(props.bars[0].data.filter((v: number | null) => v !== null)).toHaveLength(12);
  });

  it('shows no note when all is fine', () => {
    render(
      <ProductStockView
        product={{ ...product, status: 'ok', buyAfter: null, nextBatchMax: null }}
      />,
    );
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByText('Закуповувати як зазвичай.')).toBeTruthy();
  });
});
