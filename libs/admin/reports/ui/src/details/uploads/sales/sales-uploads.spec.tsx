import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SalesMonthsTable } from './sales-months-table';
import { SalesTurnoverChart } from './sales-turnover-chart';
import { SalesUploadNote } from './sales-upload-note';

import type { SalesMonth, SalesUpload } from '@admin/reports/model';

const chart = vi.hoisted(() => vi.fn());
vi.mock('../../../components/stock-charts/bars-line-chart', () => ({
  BarsLineChart: (props: { label: string }) => {
    chart(props);
    return <div aria-label={props.label} role="img" />;
  },
}));

const month = (value: string, extra: Partial<SalesMonth> = {}): SalesMonth => ({
  month: value,
  periodFrom: value,
  periodTo: `${value.slice(0, 8)}30`,
  isWholeMonth: true,
  sourceName: 'Sale Kedr.xlsx',
  uploadedAt: '2026-12-17T10:00:00Z',
  lines: 11_279,
  buyers: 480,
  quantity: 177_723,
  dollars: 465_139,
  namesWithoutCode: 0,
  ...extra,
});

const upload = (patch: Partial<SalesUpload>): SalesUpload => ({
  id: 'u1',
  fileName: 'Sale Kedr.xlsx',
  size: 1024,
  status: 'done',
  receivedAt: '2026-12-17T16:00:00Z',
  finishedAt: '2026-12-17T16:05:00Z',
  error: null,
  result: null,
  ...patch,
});

describe('SalesMonthsTable', () => {
  const months = [
    month('2025-11-01', { namesWithoutCode: 20 }),
    month('2026-11-01'),
    month('2026-12-01', { isWholeMonth: false, periodTo: '2026-12-16', dollars: 232_832 }),
  ];

  it('lists the months newest first with their state, totals and names', () => {
    render(<SalesMonthsTable matchingHref="/reports/matching" months={months} />);

    const rows = screen.getAllByRole('row').slice(1);
    expect(within(rows[0] as HTMLElement).getByText('Грудень 2026')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText('Неповний місяць')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText('по 16.12')).toBeTruthy();
    expect(within(rows[0] as HTMLElement).getByText(/^232.832 \$/)).toBeTruthy();
    expect(within(rows[1] as HTMLElement).getByText('Завантажено')).toBeTruthy();
    expect(within(rows[1] as HTMLElement).getByText('усі знайдені')).toBeTruthy();
    expect(within(rows[2] as HTMLElement).getByText('20 назв без пари')).toBeTruthy();
    expect(
      within(rows[2] as HTMLElement)
        .getByRole('link', { name: 'Зіставити →' })
        .getAttribute('href'),
    ).toBe('/reports/matching');
  });

  it('pages a long list', () => {
    const many = Array.from({ length: 60 }, (_value, index) =>
      month(`${2020 + Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}-01`),
    );
    render(<SalesMonthsTable matchingHref="/m" months={many} />);

    expect(screen.getAllByRole('row')).toHaveLength(51);
    fireEvent.click(screen.getByRole('button', { name: /наступн|next/i }));
    expect(screen.getAllByRole('row')).toHaveLength(11);
  });

  it('says when nothing is stored yet', () => {
    render(<SalesMonthsTable matchingHref="/m" months={[]} />);

    expect(screen.getByText(/Ще немає жодного місяця/)).toBeTruthy();
  });
});

describe('SalesTurnoverChart', () => {
  it('draws last year grey, this year green and the running month breathing', () => {
    render(
      <SalesTurnoverChart
        months={[month('2025-12-01'), month('2026-12-01', { isWholeMonth: false })]}
      />,
    );

    expect(screen.getByRole('img', { name: 'Оборот по місяцях, $' })).toBeTruthy();
    expect(screen.getByText('2025 сірим, 2026 зеленим. Грудень 2026 ще не повний.')).toBeTruthy();
    const props = chart.mock.calls[chart.mock.calls.length - 1]?.[0];
    expect(props.bars.map((bar: { id: string }) => bar.id)).toEqual([
      'lastYear',
      'current',
      'running',
    ]);
    expect(props.breathing).toEqual(['running']);
  });
});

describe('SalesUploadNote', () => {
  it('shows the newest file while the background task reads it', () => {
    render(
      <SalesUploadNote
        matchingHref="/m"
        months={[]}
        nameLinksHref="/n"
        upload={upload({ status: 'processing' })}
      />,
    );

    expect(screen.getByText(/обробляємо, сторінка оновиться сама/)).toBeTruthy();
  });

  it('shows why a file was refused', () => {
    render(
      <SalesUploadNote
        matchingHref="/m"
        months={[]}
        nameLinksHref="/n"
        upload={upload({ status: 'failed', error: 'Не знайдено рядок «За период с … по …».' })}
      />,
    );

    expect(screen.getByText('Не знайдено рядок «За период с … по …».')).toBeTruthy();
  });

  it('says what the file stored and links to the names without a pair', () => {
    render(
      <SalesUploadNote
        matchingHref="/reports/matching"
        months={[month('2025-11-01', { namesWithoutCode: 4 })]}
        nameLinksHref="/reports/name-links"
        upload={upload({
          result: {
            months: [],
            lines: 120,
            buyers: 14,
            products: 80,
            unlinkedProducts: 3,
            unlinkedBuyers: 0,
            skippedRows: 0,
            skippedExamples: [],
          },
        })}
      />,
    );

    expect(screen.getByText(/Завантажено 0 вкладок, 120 рядків, 14 покупців/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Звʼязати назви →' }).getAttribute('href')).toBe(
      '/reports/name-links',
    );
    expect(screen.getByText(/^4 назви без пари в 1 місяці/)).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Відкрити «Зіставлення» →' }).getAttribute('href'),
    ).toBe('/reports/matching');
  });
});
