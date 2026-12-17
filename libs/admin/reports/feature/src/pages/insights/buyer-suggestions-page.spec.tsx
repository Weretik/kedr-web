import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { BuyerSuggestionsPage } from './buyer-suggestions-page';

const api = vi.hoisted(() => ({ buyers: vi.fn(), suggestions: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesBuyersQuery: api.buyers,
  useGetBuyerSuggestionsQuery: api.suggestions,
}));

const answer = {
  key: 'будмаркет',
  name: 'ТОВ «Будмаркет Харків»',
  code: null,
  months: [],
  perMonth: 4120,
  products: 46,
  similar: 14,
  potentialPerMonth: 2350,
  suggestions: [
    {
      key: 'otlav',
      name: 'Завіса Otlav 3D',
      code: '27248',
      takenBy: 11,
      similarTotal: 14,
      usualPerMonth: 620,
    },
  ],
  suggestionsTotal: 1,
  stopped: [
    {
      key: 'gerda',
      name: 'Замок Gerda',
      code: null,
      lastMonth: '2026-09-01',
      monthsBought: 5,
      perMonth: 380,
    },
  ],
};

const show = (address: string) =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <BuyerSuggestionsPage />
    </MemoryRouter>,
  );

describe('BuyerSuggestionsPage', () => {
  beforeEach(() => {
    api.buyers.mockReset().mockReturnValue({ data: [], isFetching: false });
    api.suggestions
      .mockReset()
      .mockImplementation((_key: string, options: { skip: boolean }) =>
        options.skip
          ? { isError: false, isFetching: false }
          : { data: answer, isError: false, isFetching: false },
      );
  });

  it('asks nothing until a buyer is chosen (SC-15)', () => {
    show('/reports/buyer-suggestions');

    expect(api.suggestions).toHaveBeenLastCalledWith('', { skip: true });
    expect(screen.getByText('Виберіть покупця.')).toBeTruthy();
  });

  it('asks the suggestions of the buyer from the address (SC-15)', () => {
    show('/reports/buyer-suggestions?buyer=будмаркет');

    expect(api.suggestions).toHaveBeenLastCalledWith('будмаркет', { skip: false });
    expect(screen.getByRole('combobox', { name: 'Покупець' })).toHaveProperty(
      'value',
      'ТОВ «Будмаркет Харків»',
    );
    expect(screen.getByText('≈ 2 350 $ / міс.')).toBeTruthy();
    expect(screen.getByText('11 з 14')).toBeTruthy();
    expect(screen.getByText('вер 2026')).toBeTruthy();
  });

  it('shows the text of a 404 (SC-15)', () => {
    api.suggestions.mockReturnValue({
      isError: true,
      error: { code: 'NotFound', status: 404 },
      isFetching: false,
      refetch: vi.fn(),
    });

    show('/reports/buyer-suggestions?buyer=нікого');

    expect(screen.getByText('Цей покупець не купував за останні 12 місяців.')).toBeTruthy();
  });
});
