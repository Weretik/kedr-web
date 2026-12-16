import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DeviationTable } from './deviation-table';

import type { DeviationRow } from '@admin/reports/model';

const plain = (text: string | null | undefined) => (text ?? '').replace(/[  ]/g, ' ');

const row: DeviationRow = {
  productKey: 'ручка',
  productName: 'Ручка А (шт.)',
  productCode: '101',
  currency: 'USD',
  usual: 100,
  current: 40,
  difference: -60,
  differencePercent: -60,
  monthsSold: 5,
};

describe('DeviationTable', () => {
  it('writes turnover in the row currency and signs the difference', () => {
    render(<DeviationTable emptyText="Немає" measure="turnover" rows={[row]} />);

    const cells = screen.getAllByRole('cell').map((cell) => plain(cell.textContent));
    expect(cells).toEqual([
      'Ручка А (шт.)Код 101',
      '100,00 USD',
      '40,00 USD',
      '−60,00 USD',
      '−60 %',
      '5',
    ]);
  });

  it('says so when no product falls into the section', () => {
    render(<DeviationTable emptyText="Провисань немає." measure="quantity" rows={[]} />);

    expect(screen.getByText('Провисань немає.')).toBeTruthy();
    expect(screen.queryByRole('table')).toBeNull();
  });
});
