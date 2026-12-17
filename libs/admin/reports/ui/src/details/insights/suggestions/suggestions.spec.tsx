import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StoppedTable } from './stopped-table';
import { SuggestionFigures } from './suggestion-figures';
import { SuggestionsTable } from './suggestions-table';

const suggestion = (index: number) => ({
  key: `p${index}`,
  name: `Товар ${index}`,
  code: '27248',
  takenBy: 11,
  similarTotal: 14,
  usualPerMonth: 620,
});

describe('SuggestionFigures', () => {
  it('shows the four figures in whole dollars, what can be added in green', () => {
    render(
      <SuggestionFigures
        value={{
          key: 'b',
          name: 'Будмаркет',
          code: null,
          months: [],
          perMonth: 4120.4,
          products: 46,
          similar: 14,
          potentialPerMonth: 2350,
          suggestions: [],
          suggestionsTotal: 0,
          stopped: [],
        }}
      />,
    );

    expect(screen.getByText('4 120 $')).toBeTruthy();
    expect(screen.getByText('46')).toBeTruthy();
    expect(screen.getByText('≈ 2 350 $ / міс.')).toBeTruthy();
  });
});

describe('SuggestionsTable', () => {
  it('shows six rows and then all of them', () => {
    render(<SuggestionsTable rows={Array.from({ length: 8 }, (_, index) => suggestion(index))} />);

    expect(screen.getAllByText('11 з 14')).toHaveLength(6);
    fireEvent.click(screen.getByRole('button', { name: 'Показати всі 8' }));
    expect(screen.getAllByText('11 з 14')).toHaveLength(8);
    expect(screen.getAllByText('620 $')).toHaveLength(8);
  });
});

describe('StoppedTable', () => {
  it('marks the last month in red', () => {
    render(
      <StoppedTable
        rows={[
          {
            key: 'z',
            name: 'Замок',
            code: null,
            lastMonth: '2026-09-01',
            monthsBought: 6,
            perMonth: 380,
          },
        ]}
      />,
    );

    expect(screen.getByText('вер 2026').closest('.MuiChip-colorError')).toBeTruthy();
    expect(screen.getByText('380 $')).toBeTruthy();
  });
});
