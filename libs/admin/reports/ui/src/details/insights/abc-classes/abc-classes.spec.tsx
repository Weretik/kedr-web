import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { AbcClassCards } from './abc-class-cards';
import { AbcTable } from './abc-table';

const classes = [
  { class: 'A' as const, count: 96, turnover: 410000, share: 80 },
  { class: 'B' as const, count: 182, turnover: 76800, share: 15 },
];

const row = {
  rank: 2,
  key: 'agb',
  name: 'Ручка-кнопка AGB',
  code: '27248',
  class: 'A' as const,
  turnover: 9105,
  share: 6.4,
  cumulativeShare: 13.2,
  lastYearClass: 'B' as const,
};

describe('AbcClassCards', () => {
  it('shows the three classes with their share and count; a click chooses one', () => {
    const onChange = vi.fn();
    render(<AbcClassCards classes={classes} onChange={onChange} subject="products" value="A" />);

    expect(screen.getByRole('button', { name: /Головні/, pressed: true })).toBeTruthy();
    expect(screen.getByText('96 товарів')).toBeTruthy();
    expect(screen.getByText('80 % обороту')).toBeTruthy();
    expect(screen.getByText('0 товарів')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Середні/ }));
    expect(onChange).toHaveBeenCalledWith('B');
  });
});

describe('AbcTable', () => {
  it('shows a row with its dollars, share and only a change of class', () => {
    const onShowChart = vi.fn();
    render(
      <AbcTable
        emptyText="Нічого"
        onShowChart={onShowChart}
        rows={[row, { ...row, key: 'same', lastYearClass: 'A' }]}
        subject="products"
      />,
    );

    expect(screen.getAllByText('9 105 $')).toHaveLength(2);
    expect(screen.getAllByText('6,4 %')).toHaveLength(2);
    expect(screen.getAllByText('B → A')).toHaveLength(1);

    fireEvent.click(screen.getAllByRole('button', { name: 'Графік «Ручка-кнопка AGB»' })[0]!);
    expect(onShowChart).toHaveBeenCalledWith(row);
  });

  it('says so when the class is empty', () => {
    render(
      <AbcTable emptyText="Нічого не знайдено." onShowChart={vi.fn()} rows={[]} subject="buyers" />,
    );

    expect(screen.getByText('Нічого не знайдено.')).toBeTruthy();
  });
});
