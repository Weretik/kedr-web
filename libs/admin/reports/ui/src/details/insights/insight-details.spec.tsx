import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { BuyerFlowCards } from './buyer-flow/buyer-flow-cards';
import { BuyerFlowChart } from './buyer-flow/buyer-flow-chart';
import { BuyerFlowTable } from './buyer-flow/buyer-flow-table';
import { DifferenceBars } from './year-over-year/difference-bars';
import { YearOverYearCards } from './year-over-year/year-over-year-cards';
import { YearOverYearTable } from './year-over-year/year-over-year-table';

import type { BuyerFlow, YearOverYear, YearOverYearRow } from '@admin/reports/model';

const bar = vi.hoisted(() => vi.fn());
vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: (props: unknown) => {
    bar(props);
    return <div data-testid="bar-chart" />;
  },
}));

const period = {
  from: '2026-01-01',
  to: '2026-11-01',
  baseFrom: '2025-01-01',
  baseTo: '2025-11-01',
  hasLastYear: true,
  runningUntil: null,
};
const year = { kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' } as const;
const row: YearOverYearRow = {
  key: 'р',
  name: 'Ручка А',
  code: '27100',
  base: 4002,
  current: 5451,
  difference: 1449,
  percent: 36.2,
  months: [{ month: '2026-01-01', base: 100, current: 200 }],
};
const yoy: YearOverYear = {
  period,
  subject: 'products',
  group: 'growth',
  turnover: { current: 512340, base: 468120, difference: 44220, percent: 9.4 },
  summary: {
    growth: { count: 214, difference: 96210 },
    decline: { count: 187, difference: -52000 },
    new: { count: 96, difference: 31400 },
  },
  topGrowth: [row],
  topDecline: [],
  rows: [row],
  page: 1,
  pageSize: 50,
  total: 1,
};

describe('year over year blocks', () => {
  it('shows the four cards and chooses a group', () => {
    const onGroupChange = vi.fn();
    render(
      <YearOverYearCards data={yoy} group="growth" onGroupChange={onGroupChange} period={year} />,
    );

    expect(screen.getByText('Оборот січ – лис 2026')).toBeTruthy();
    expect(screen.getByText('січ – лис 2025: 468 120 $')).toBeTruthy();
    expect(screen.getByText('214 товарів')).toBeTruthy();
    expect(screen.getByText('−52 000 $')).toBeTruthy();
    fireEvent.click(screen.getByText('Впали'));
    expect(onGroupChange).toHaveBeenCalledWith('decline');
  });

  it('lists the biggest changes and says when there are none', () => {
    const { rerender } = render(<DifferenceBars emptyText="Нічого" rows={[row]} tone="good" />);
    expect(screen.getByText('+1 449 $')).toBeTruthy();
    rerender(<DifferenceBars emptyText="Нічого" rows={[]} tone="bad" />);
    expect(screen.getByText('Нічого')).toBeTruthy();
  });

  it('shows a row with both years and opens its chart', () => {
    const onShowChart = vi.fn();
    render(
      <YearOverYearTable onShowChart={onShowChart} rows={[row]} subject="products" year={2026} />,
    );

    expect(screen.getByText('2025, $')).toBeTruthy();
    expect(screen.getByText('+36,2 %')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Графік «Ручка А»' }));
    expect(onShowChart).toHaveBeenCalledWith(row);
  });
});

const group = (count: number, turnover: number, share: number | null = null) => ({
  count,
  turnover,
  share,
});
const flow: BuyerFlow = {
  period: { ...period, runningUntil: '2026-12-16' },
  lostAfter: 3,
  group: 'lost',
  periodTurnover: 100000,
  summary: {
    new: group(38, 41200),
    returned: group(12, 8300),
    lost: group(27, 46080),
    regular: group(186, 78000, 78),
  },
  months: [
    { month: '2026-11-01', new: 3, lost: 2 },
    { month: '2026-12-01', new: 1, lost: 1 },
  ],
  rows: [
    {
      key: 'е',
      name: 'ТОВ Епіцентр',
      code: null,
      firstMonth: '2024-01-01',
      lastMonth: '2025-09-01',
      lostMonth: '2025-12-01',
      turnover: 18400,
      monthsBought: 11,
      topProduct: 'Замок Gerda',
    },
  ],
  page: 1,
  pageSize: 50,
  total: 1,
};

describe('buyer flow blocks', () => {
  it('shows the cards with dollars and the regular share', () => {
    render(<BuyerFlowCards data={flow} group="lost" onGroupChange={vi.fn()} period={year} />);

    expect(screen.getByText('вперше купили за 2026')).toBeTruthy();
    expect(screen.getByText('−46 080 $')).toBeTruthy();
    expect(screen.getByText('78 % обороту')).toBeTruthy();
  });

  it('draws the running month as its own pale columns', () => {
    render(<BuyerFlowChart months={flow.months} runningUntil="2026-12-16" />);

    const props = bar.mock.lastCall?.[0] as { series: { id: string; data: (number | null)[] }[] };
    expect(props.series.map((item) => item.id)).toEqual([
      'new',
      'lost',
      'new-running',
      'lost-running',
    ]);
    expect(props.series[0]?.data).toEqual([3, null]);
    expect(props.series[3]?.data).toEqual([null, -1]);
  });

  it('marks the last purchase of a lost buyer in red', () => {
    render(<BuyerFlowTable group="lost" onShowChart={vi.fn()} rows={flow.rows} />);

    expect(screen.getByText('Брав за рік до, $')).toBeTruthy();
    expect(screen.getByText('вер 25')).toBeTruthy();
    expect(screen.getByText('11 з 12')).toBeTruthy();
  });
});
