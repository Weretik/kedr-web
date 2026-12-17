import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SeasonalityPage } from './seasonality-page';

const api = vi.hoisted(() => ({ season: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({ useGetSeasonalityQuery: api.season }));

const product = {
  key: 'gerda',
  name: 'Замок врізний Gerda ZW 701',
  code: '27618',
  index: [0.6, 1.1, 1.31, 1.44, 1, 1, 0.9, 0.9, 1, 1.1, 1.1, 0.6],
  peakFrom: 3,
  peakTo: 4,
  peakIndex: 1.48,
  buyBefore: 2,
};
const season = {
  enoughData: true,
  wholeMonths: 23,
  firstMonth: '2025-01-01',
  lastMonth: '2026-11-01',
  overall: Array(12).fill(1),
  soon: [product],
  soonTotal: 1,
  items: [product],
  page: 1,
  pageSize: 50,
  total: 64,
};

const show = () =>
  render(
    <MemoryRouter initialEntries={['/reports/seasonality']}>
      <SeasonalityPage />
    </MemoryRouter>,
  );

describe('SeasonalityPage', () => {
  beforeEach(() => {
    api.season.mockReset().mockReturnValue({ data: season, isError: false, isFetching: false });
  });

  it('shows the cards, the products and the season of the first one (SC-14)', () => {
    show();

    expect(api.season).toHaveBeenLastCalledWith({
      onlySeasonal: true,
      search: '',
      page: 1,
      pageSize: 50,
    });
    expect(screen.getByText('Дані: 2025 – 2026.')).toBeTruthy();
    expect(screen.getByText('закупити до лютого')).toBeTruthy();
    expect(screen.getByText('Сезонні товари: 64')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'кві: сильний' })).toBeTruthy();
    expect(screen.getByText('Закупити до лютого.')).toBeTruthy();
  });

  it('lists every product on «Усі товари»', () => {
    show();

    fireEvent.click(screen.getByRole('button', { name: 'Усі товари' }));

    expect(api.season).toHaveBeenLastCalledWith(expect.objectContaining({ onlySeasonal: false }));
  });

  it('asks for a whole year while there is not enough data (SC-14)', () => {
    api.season.mockReturnValue({
      data: { ...season, enoughData: false, soon: [], items: [], overall: [], total: 0 },
      isError: false,
      isFetching: false,
    });

    show();

    expect(screen.getByText(/завантажте продажі хоча б за 12 місяців/)).toBeTruthy();
    expect(screen.queryByText('Скоро сезон')).toBeNull();
  });
});
