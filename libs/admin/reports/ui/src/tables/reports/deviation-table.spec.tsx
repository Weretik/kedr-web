import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeviationTable } from './deviation-table';

import type { DeviationRow } from '@admin/reports/model';

const plain = (text: string | null | undefined) => (text ?? '').replace(/[  ]/g, ' ');

const row: DeviationRow = {
  key: 'ручка',
  name: 'Ручка А (шт.)',
  code: '101',
  currency: 'USD',
  usual: 100,
  current: 40,
  difference: -60,
  differencePercent: -60,
  monthsSold: 5,
};

const rows = (count: number): DeviationRow[] =>
  Array.from({ length: count }, (_, index) => ({
    ...row,
    key: `k${index}`,
    name: `Товар ${index}`,
  }));

describe('DeviationTable', () => {
  it('writes turnover in dollars and signs the difference', () => {
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Немає"
        measure="turnover"
        onShowChart={vi.fn()}
        rows={[row]}
        subject="products"
      />,
    );

    const cells = screen.getAllByRole('cell').map((cell) => plain(cell.textContent));
    expect(cells).toEqual(['Ручка А (шт.)Код 101', '100 $', '40 $', '−60 $−60 %', 'Графік']);
  });

  it('opens the chart of a row', () => {
    const onShowChart = vi.fn();
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Немає"
        measure="turnover"
        onShowChart={onShowChart}
        rows={[row]}
        subject="products"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Графік «Ручка А (шт.)»' }));
    expect(onShowChart).toHaveBeenCalledWith(row);
  });

  it('shows ten rows and the rest after «Показати всі»', () => {
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Немає"
        measure="quantity"
        onShowChart={vi.fn()}
        rows={rows(12)}
        subject="buyers"
      />,
    );

    expect(screen.getAllByRole('button', { name: /^Графік/ })).toHaveLength(10);
    expect(screen.getByRole('columnheader', { name: 'Покупець' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Показати всі 12' }));
    expect(screen.getAllByRole('button', { name: /^Графік/ })).toHaveLength(12);
  });

  it('says so when nothing falls into the tab', () => {
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Провисань немає."
        measure="quantity"
        onShowChart={vi.fn()}
        rows={[]}
        subject="products"
      />,
    );

    expect(screen.getByText('Провисань немає.')).toBeTruthy();
  });
});
