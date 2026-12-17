import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MatrixGrid } from './matrix-grid';
import { MatrixTable } from './matrix-table';

import type { MatrixRow } from '@admin/reports/model';

const row: MatrixRow = {
  code: '7319',
  name: 'Циліндр GWK 70',
  group: null,
  class: 'A',
  stability: 'even',
  turnover: 12_400,
  average: 41.6,
  median: 41.6,
  sales: Array.from({ length: 24 }, () => 40),
  stock: 90,
  toOrder: false,
};

describe('MatrixGrid', () => {
  it('shows every cell with its advice and chooses one by a click', () => {
    const onSelect = vi.fn();
    render(
      <MatrixGrid
        abcClass="A"
        cells={[{ class: 'A', stability: 'even', count: 220, share: 58 }]}
        onSelect={onSelect}
        stability="even"
      />,
    );
    expect(screen.getAllByRole('button')).toHaveLength(9);
    expect(screen.getByText('товарів · 58 % обороту')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'A · рівно: 220' }).getAttribute('aria-pressed'),
    ).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'C · рідко: 0' }));
    expect(onSelect).toHaveBeenCalledWith('C', 'rare');
  });
});

describe('MatrixTable', () => {
  it('names the minimum to keep and opens the product', () => {
    const onOpen = vi.fn();
    render(<MatrixTable onOpen={onOpen} rows={[row]} salesLabel="Продажі 2025 | 2026" />);
    expect(screen.getByText('тримати завжди: мінімум 42 шт')).toBeTruthy();
    fireEvent.click(screen.getByText('Циліндр GWK 70'));
    expect(onOpen).toHaveBeenCalledWith(row);
  });
});
