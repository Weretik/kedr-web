import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SeasonCards } from './season-cards';
import { SeasonProductView } from './season-product-view';
import { SeasonTable } from './season-table';

const product = (key: string, peakFrom: number) => ({
  key,
  name: `Товар ${key}`,
  code: '27618',
  index: [0.5, 1.1, 1.31, 3.9, 1, 1, 1, 1, 1, 1, 1, 0.6],
  peakFrom,
  peakTo: peakFrom + 1,
  peakIndex: 3.9,
  buyBefore: peakFrom - 1,
});

const report = {
  enoughData: true,
  wholeMonths: 23,
  firstMonth: '2025-01-01',
  lastMonth: '2026-11-01',
  overall: [0.93, 0.82, 1, 1, 1, 1, 1.12, 1, 1.22, 1, 1, 0.77],
  soon: [product('a', 3)],
  soonTotal: 8,
  items: [product('a', 3)],
  page: 1,
  pageSize: 50,
  total: 64,
};

describe('SeasonCards', () => {
  it('answers first: what to buy soon, this month, the strongest and the weakest month', () => {
    render(<SeasonCards now={new Date(2026, 11, 17)} report={report} />);

    expect(screen.getByText('8 товарів')).toBeTruthy();
    expect(screen.getByText('закупити до лютого')).toBeTruthy();
    expect(screen.getByText('Вересень')).toBeTruthy();
    expect(screen.getByText('Грудень (неповний)')).toBeTruthy();
    expect(screen.getByText('зазвичай −23 % до звичайного місяця')).toBeTruthy();
    expect(screen.getByText('Лютий')).toBeTruthy();
    expect(screen.queryByText('Грудень')).toBeNull();
  });

  it('never asks to buy before the running month', () => {
    const january = { ...product('b', 1), peakTo: 2, buyBefore: 12 };
    render(<SeasonCards now={new Date(2026, 11, 17)} report={{ ...report, soon: [january] }} />);

    expect(screen.getByText('закупити до січня')).toBeTruthy();
    expect(screen.queryByText('закупити до грудня')).toBeNull();
  });

  it('says the running month is not over without a whole one stored', () => {
    render(
      <SeasonCards
        now={new Date(2026, 11, 17)}
        report={{ ...report, firstMonth: '2026-01-01', wholeMonths: 11 }}
      />,
    );

    expect(screen.getByText('ще не закінчився')).toBeTruthy();
  });
});

describe('SeasonTable', () => {
  it('shows the year in squares, the peak and the buy month, and picks a product', () => {
    const onSelect = vi.fn();
    render(
      <SeasonTable
        emptyText="—"
        onSelect={onSelect}
        rows={[product('a', 3)]}
        selected="a"
        soonKeys={new Set(['a'])}
      />,
    );

    expect(screen.getByRole('img', { name: 'кві: сильний' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'січ: слабкий' })).toBeTruthy();
    expect(screen.getByText('пік бер–кві')).toBeTruthy();
    expect(screen.getByText('до лютого').closest('.MuiChip-colorWarning')).toBeTruthy();
    fireEvent.click(screen.getByText('Товар a'));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ key: 'a' }));
  });
});

describe('SeasonProductView', () => {
  it('says in words until when to buy and why, with a bar per month', () => {
    render(<SeasonProductView product={product('a', 3)} />);

    expect(screen.getByText('Закупити до лютого.')).toBeTruthy();
    expect(
      screen.getByText('У березні–квітні продають у 3,9 раза більше, ніж у звичайний місяць.'),
    ).toBeTruthy();
    expect(screen.getByText('×3,9')).toBeTruthy();
  });
});
