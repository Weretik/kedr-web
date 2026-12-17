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

const plain = () => screen.getByRole('cell').textContent?.replace(/\s/g, ' ');

describe('SalesCell', () => {
  it('stays empty for a month without sales', () => {
    inRow(<SalesCell measure="turnover" />);

    expect(plain()).toBe('');
  });

  it('shows whole dollars, never hryvnia', () => {
    inRow(<SalesCell measure="turnover" value={9614.4} />);

    expect(plain()).toBe('9 614 $');
  });

  it('shows pieces when the quantity is chosen', () => {
    inRow(<SalesCell measure="quantity" value={12} />);

    expect(plain()).toBe('12');
  });
});
