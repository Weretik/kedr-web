import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DriversList } from './drivers-list';
import { LostBuyersList } from './lost-buyers-list';
import { NewBuyersList } from './new-buyers-list';
import { OverviewFigures } from './overview-figures';
import { OverviewSummaryList } from './overview-summary-list';

import type { SalesOverview } from '@admin/reports/model';

const plain = (text: string | null | undefined) => (text ?? '').replace(/[  ]/g, ' ');
const figure = (current: number, usual: number) => ({
  current,
  usual,
  lastYear: null,
  mean: usual,
});

const overview: SalesOverview = {
  month: '2026-11',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-09', '2026-10'],
  lastYearMonth: null,
  base: 'usual',
  turnover: figure(41200, 40000),
  buyers: figure(30, 32),
  products: figure(120, 110),
  averageCheck: figure(1373, 1250),
  usualMonthTurnover: 40000,
  meanMonthTurnover: 40000,
  months: [],
  productDrivers: { base: 0, current: 0, growth: [], decline: [] },
  buyerDrivers: { base: 0, current: 0, growth: [], decline: [] },
  lostBuyers: [],
  lostBuyersTotal: 0,
  newBuyers: [],
  newBuyersTotal: 0,
};

describe('overview details', () => {
  it('shows the four figures in dollars', () => {
    render(<OverviewFigures overview={overview} />);

    expect(screen.getByText('Оборот, $')).toBeTruthy();
    expect(plain(document.body.textContent)).toContain('Оборот, $41 200до звичайного+3 %');
    // Without last year's month only «до звичайного» is shown.
    expect(document.body.textContent).not.toContain('2025');
  });

  it('shows the same month last year next to «зазвичай»', () => {
    render(
      <OverviewFigures
        overview={{
          ...overview,
          lastYearMonth: '2025-11',
          turnover: { current: 41200, usual: 40000, lastYear: 44000, mean: 40000 },
        }}
      />,
    );

    expect(plain(document.body.textContent)).toContain(
      'Оборот, $41 200до звичайного+3 %до листопада 2025−6 %',
    );
    expect(screen.getByText('Середній чек, $')).toBeTruthy();
  });

  it('lists the main lines of the month', () => {
    render(
      <OverviewSummaryList
        lines={[{ tag: 'Ріст', text: 'Оборот вище звичайного.', tone: 'good' }]}
      />,
    );

    expect(screen.getByText('Оборот вище звичайного.')).toBeTruthy();
  });

  it('draws gains and losses with signed dollars', () => {
    render(
      <DriversList
        drivers={{
          base: 0,
          current: 0,
          growth: [
            { key: 'a', name: 'Ручка А', code: null, base: 0, current: 500, difference: 500 },
          ],
          decline: [
            { key: 'b', name: 'Замок Б', code: null, base: 300, current: 0, difference: -300 },
          ],
        }}
      />,
    );

    expect(plain(screen.getByText('Ручка А').parentElement?.textContent)).toContain('+500 $');
    expect(plain(screen.getByText('Замок Б').parentElement?.textContent)).toContain('−300 $');
  });

  it('lists lost and new buyers', () => {
    render(
      <>
        <LostBuyersList
          buyers={[
            { key: 'x', name: 'Магазин Х', code: null, usual: 900, monthsBought: ['2026-09'] },
          ]}
          months={['2025-12', '2026-10']}
          total={1}
        />
        <NewBuyersList
          buyers={[{ key: 'n', name: 'Новий', code: null, turnover: 200 }]}
          total={1}
        />
      </>,
    );

    expect(screen.getByText('Магазин Х')).toBeTruthy();
    // The dots say which months they are and what the money means (owner 2026-12-17).
    expect(screen.getByText('Купував: грудень 2025 – жовтень 2026')).toBeTruthy();
    expect(screen.getByText('Зазвичай за місяць')).toBeTruthy();
    expect(screen.getByText('Новий')).toBeTruthy();
  });
});
