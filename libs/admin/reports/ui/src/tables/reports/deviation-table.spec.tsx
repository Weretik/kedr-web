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
  stockOut: false,
  mean: 90,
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
    expect(cells).toEqual([
      'Ручка А (шт.)Код 101',
      '100 $сер. 90 $',
      '40 $',
      '−60 $−60 %',
      'Графік',
    ]);
  });

  it('says the stock was zero when a product sagged for lack of goods', () => {
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Немає"
        measure="turnover"
        onShowChart={vi.fn()}
        rows={[
          { ...row, stockOut: true },
          { ...row, key: 'b', name: 'Б', stockOut: false },
        ]}
        subject="products"
      />,
    );

    expect(screen.getAllByText('на складі був нуль')).toHaveLength(1);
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

  it('scrolls the rows inside the table and pages a long list, no «Показати всі» (owner 2026-12-17)', () => {
    render(
      <DeviationTable
        monthTitle="Листопад"
        emptyText="Немає"
        measure="quantity"
        onShowChart={vi.fn()}
        rows={rows(30)}
        subject="buyers"
      />,
    );

    expect(screen.getAllByRole('button', { name: /^Графік/ })).toHaveLength(25);
    expect(screen.getByRole('columnheader', { name: 'Покупець' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Показати всі/ })).toBeNull();
    expect(screen.getByText(/1–25 (з|of) 30/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /наступн|next/i }));
    expect(screen.getAllByRole('button', { name: /^Графік/ })).toHaveLength(5);
  });

  it('shows no pages for a short list', () => {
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

    expect(screen.getAllByRole('button', { name: /^Графік/ })).toHaveLength(12);
    expect(screen.queryByText(/(з|of) 12/)).toBeNull();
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
