import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { StockMonthsTable } from './stock-months-table';
import { StockMovesChart } from './stock-moves-chart';
import { StockUploadNote } from './stock-upload-note';

import type { StockMonth, StockUpload } from '@admin/reports/model';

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
  it('marks the problems and opens the negative rows of a month', () => {
    render(<StockMonthsTable months={months} />);
    expect(screen.getByText('21 рядків')).toBeTruthy();
    expect(screen.getByText('7 не збігається з кінцем бер')).toBeTruthy();
    expect(screen.getByText('неповний, по 17.12')).toBeTruthy();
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
  });
});

describe('StockUploadNote', () => {
  const upload: StockUpload = {
    id: 'u1',
    fileName: 'рух.xlsx',
    size: 10,
    status: 'processing',
    receivedAt: '2026-12-17T16:00:00Z',
    finishedAt: null,
    error: null,
    result: null,
  };

  it('says a file is being read', () => {
    render(<StockUploadNote upload={upload} />);
    expect(screen.getByText(/обробляємо/)).toBeTruthy();
  });

  it('shows the reason of a refused file', () => {
    render(
      <StockUploadNote upload={{ ...upload, status: 'failed', error: 'Немає колонки «Код»' }} />,
    );
    expect(screen.getByText('Немає колонки «Код»')).toBeTruthy();
  });
});
