import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SalesCell } from './sales-cell';

import type { ReactElement } from 'react';

const inRow = (cell: ReactElement) =>
  render(
    <table>
      <tbody>
        <tr>{cell}</tr>
      </tbody>
    </table>,
  );

describe('SalesCell', () => {
  it('stays empty for a month without sales', () => {
    inRow(<SalesCell />);

    expect(screen.getByRole('cell').textContent).toBe('');
  });

  it('shows quantity over turnover', () => {
    inRow(<SalesCell quantity={2} turnover={[{ currency: 'UAH', amount: 10 }]} />);

    expect(screen.getByRole('cell').textContent?.replace(/[  ]/g, ' ')).toBe('210,00 грн');
  });
});
