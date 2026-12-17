import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeviationItemView } from './deviation-item-view';

import type { DeviationItem } from '@admin/reports/model';

vi.mock('@mui/x-charts/BarChart', () => ({ BarChart: () => <div data-testid="bar-chart" /> }));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({ ChartsReferenceLine: () => null }));

const plain = (text: string | null | undefined) => (text ?? '').replace(/[  ]/g, ' ');

const item: DeviationItem = {
  key: 'ручка',
  name: 'Ручка А',
  code: '101',
  subject: 'products',
  measure: 'turnover',
  base: 'usual',
  month: '2026-11',
  isWholeMonth: true,
  usual: 1000,
  current: 400,
  difference: -600,
  differencePercent: -60,
  usualWholeMonth: 1000,
  mean: 1000,
  meanWholeMonth: 1000,
  months: [
    { month: '2026-10', amount: 1000, wholeMonthAmount: 1000, isWholeMonth: true },
    { month: '2026-11', amount: 400, wholeMonthAmount: 400, isWholeMonth: true },
  ],
  parts: [
    { key: 'a', name: 'Магазин А', usual: 500, current: 0, difference: -500 },
    { key: 'b', name: 'Магазин Б', usual: 100, current: 0, difference: -100 },
  ],
  othersCount: 3,
  othersDifference: 0,
};

describe('DeviationItemView', () => {
  it('shows the sentence, three numbers, the chart and who took less', () => {
    render(<DeviationItemView item={item} />);

    expect(plain(document.body.textContent)).toContain('Продали на 600 $ менше звичайного (60 %).');
    expect(plain(screen.getByText('Різниця').parentElement?.textContent)).toContain('−600 $');
    expect(screen.getByTestId('bar-chart')).toBeTruthy();
    expect(screen.getByText('Хто взяв менше')).toBeTruthy();
    expect(screen.getByText('Магазин А')).toBeTruthy();
    expect(screen.getByText('Інші 3')).toBeTruthy();
  });

  it('names products for a buyer and «Рік тому» against last year', () => {
    render(<DeviationItemView item={{ ...item, base: 'lastYear', subject: 'buyers' }} />);

    expect(screen.getByText('Рік тому')).toBeTruthy();
    expect(screen.getByText('Яких товарів взяв менше')).toBeTruthy();
  });
});
