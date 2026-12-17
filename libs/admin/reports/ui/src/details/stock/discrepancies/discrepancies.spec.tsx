import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DiscrepancyCards } from './discrepancy-cards';
import { DiscrepancyMonthChart } from './discrepancy-month-chart';
import { DiscrepancyTable } from './discrepancy-table';

import type { DiscrepancyRow, StockDiscrepancies } from '@admin/reports/model';

const chart = vi.hoisted(() => vi.fn());
vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => {
    chart(props);
    return <div aria-label={props.label} role="img" />;
  },
}));

const row: DiscrepancyRow = {
  code: '7319',
  name: 'Циліндр GWK 70 (шт.)',
  group: null,
  outgoing: 120,
  sold: 10,
  difference: 110,
  dollars: 1300,
  reason: 'bigOutWithoutSale',
  months: [{ month: '2026-01-01', difference: 110 }],
};
const total = { count: 3, quantity: 200, dollars: 2000 };
const report: StockDiscrepancies = {
  from: '2026-01-01',
  to: '2026-02-01',
  more: total,
  less: total,
  peak: { month: '2026-01-01', count: 233, share: 61 },
  byMonth: [
    { month: '2026-01-01', count: 233 },
    { month: '2026-02-01', count: 40 },
  ],
  items: [row],
  page: 1,
  pageSize: 50,
  total: 1,
};

describe('DiscrepancyCards', () => {
  it('chooses the direction and names the peak month', () => {
    const onSelect = vi.fn();
    render(<DiscrepancyCards direction="more" onSelect={onSelect} report={report} />);
    expect(screen.getByText('Січень')).toBeTruthy();
    expect(screen.getByText('61 % усіх розбіжностей періоду')).toBeTruthy();
    fireEvent.click(screen.getByText('Продано більше, ніж розхід'));
    expect(onSelect).toHaveBeenCalledWith('less');
  });

  it('drops the peak card when only one month is in the window', () => {
    const first = { ...report, to: '2026-01-01', byMonth: [{ month: '2026-01-01', count: 233 }] };
    render(<DiscrepancyCards direction="more" onSelect={vi.fn()} report={first} />);
    expect(screen.queryByText('Найбільше розбіжностей')).toBeNull();
  });
});

describe('DiscrepancyMonthChart', () => {
  it('blinks only the peak month', () => {
    render(<DiscrepancyMonthChart report={report} title="По місяцях" />);
    const props = chart.mock.calls[0]?.[0];
    expect(props.blinking).toEqual(['peak']);
    expect(props.bars[1].data).toEqual([233, null]);
  });

  it('draws no one-bar chart for a single month', () => {
    chart.mockClear();
    const first = { ...report, to: '2026-01-01', byMonth: [{ month: '2026-01-01', count: 233 }] };
    const { container } = render(<DiscrepancyMonthChart report={first} title="По місяцях" />);
    expect(chart).not.toHaveBeenCalled();
    expect(container.textContent).toBe('');
  });
});

describe('DiscrepancyTable', () => {
  it('marks a big month dark and gives the likely reason', () => {
    const onOpen = vi.fn();
    render(<DiscrepancyTable months={['2026-01-01', '2026-02-01']} onOpen={onOpen} rows={[row]} />);
    expect(screen.getByTitle('січ').textContent).toBe('+110');
    expect(screen.getByText(/повернення постачальнику/)).toBeTruthy();
    fireEvent.click(screen.getByText('Циліндр GWK 70'));
    expect(onOpen).toHaveBeenCalledWith(row);
  });
});
