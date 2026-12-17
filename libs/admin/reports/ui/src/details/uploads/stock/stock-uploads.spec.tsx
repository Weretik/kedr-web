import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { StockMonthsTable } from './stock-months-table';
import { StockMovesChart } from './stock-moves-chart';

import type { StockMonth } from '@admin/reports/model';

const chart = vi.hoisted(() => vi.fn());
vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => {
    chart(props);
    return <div aria-label={props.label} role="img" />;
  },
}));

const month = (value: string, extra: Partial<StockMonth> = {}): StockMonth => ({
  month: value,
  periodFrom: value,
  periodTo: `${value.slice(0, 8)}30`,
  isPartial: false,
  rows: 1100,
  codes: 1100,
  newCodes: 0,
  negativeRows: 0,
  skippedRows: 0,
  incoming: 9000,
  outgoing: 8000,
  endStock: 120_000,
  discrepancies: 0,
  startMismatches: 0,
  negativeExamples: [],
  ...extra,
});
const months = [
  month('2026-03-01'),
  month('2026-04-01', {
    negativeRows: 21,
    startMismatches: 7,
    negativeExamples: [{ code: '1', name: 'Ручка Rio', incoming: -4, outgoing: 0 }],
  }),
  month('2026-12-01', { isPartial: true, periodTo: '2026-12-17' }),
];

describe('StockMonthsTable', () => {
  it('lists the months newest first with their state and marks the problems', () => {
    render(<StockMonthsTable months={months} />);
    const rows = screen.getAllByRole('row').slice(1);
    expect(within(rows[0] as HTMLElement).getByText('Грудень 2026')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText('Неповний')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText('по 17 грудня')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText('збігається')).toBeTruthy();
    expect(within(rows[1] as HTMLElement).getByText('Квітень 2026')).toBeTruthy();
    expect(within(rows[1] as HTMLElement).getByText('21 від’ємних')).toBeTruthy();
    expect(within(rows[1] as HTMLElement).getByText('7 кодів')).toBeTruthy();
    expect(screen.getAllByText('Завантажено')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /наступн|next/i })).toBeTruthy();
    fireEvent.click(screen.getByText('Квітень 2026'));
    expect(screen.getByText(/Ручка Rio — прихід -4/)).toBeTruthy();
  });

  it('asks for a file when nothing is stored', () => {
    render(<StockMonthsTable months={[]} />);
    expect(screen.getByText(/Завантажте файл «Рух товарів»/)).toBeTruthy();
  });
});

describe('StockMovesChart', () => {
  it('keeps the running month apart so it can breathe', () => {
    render(<StockMovesChart label="Прихід і розхід" months={months} />);
    const props = chart.mock.calls[0]?.[0];
    expect(props.breathing).toEqual(['incomingRunning', 'outgoingRunning']);
    expect(props.bars[1].data).toEqual([null, null, 9000]);
    expect(props.line).toBeUndefined();
  });
});
