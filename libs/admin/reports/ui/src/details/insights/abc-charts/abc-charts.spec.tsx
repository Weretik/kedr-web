import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ConcentrationCard } from './concentration-card';
import { ParetoChart } from './pareto-chart';

const charts = vi.hoisted(() => ({ container: vi.fn(), pie: vi.fn(), line: vi.fn() }));

vi.mock('@mui/x-charts/ChartsContainer', () => ({
  ChartsContainer: (props: { children?: unknown }) => {
    charts.container(props);
    return <div>{props.children as never}</div>;
  },
}));
vi.mock('@mui/x-charts/BarChart', () => ({ BarPlot: () => null }));
vi.mock('@mui/x-charts/LineChart', () => ({ LinePlot: () => null }));
vi.mock('@mui/x-charts/ChartsYAxis', () => ({ ChartsYAxis: () => null }));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: (props: { label: string }) => {
    charts.line(props);
    return <span>{props.label}</span>;
  },
}));
vi.mock('@mui/x-charts/PieChart', () => ({
  PieChart: (props: unknown) => {
    charts.pie(props);
    return null;
  },
}));

const concentration = {
  top10Share: 46,
  next40Share: 30,
  restShare: 24,
  restCount: 512,
  lastYearTop10Share: 39,
  topBuyers: [
    { key: 'b', name: 'ТОВ «Будмаркет»', code: null, turnover: 1, share: 9.8 },
    { key: 'e', name: 'ТОВ «Епіцентр»', code: null, turnover: 1, share: 7.1 },
  ],
};

describe('ParetoChart', () => {
  it('says how many rows make 80 % and marks the chosen class zone', () => {
    render(
      <ParetoChart
        chosen="B"
        classes={[
          { class: 'A', count: 9, turnover: 1, share: 80 },
          { class: 'B', count: 16, turnover: 1, share: 15 },
          { class: 'C', count: 75, turnover: 1, share: 5 },
        ]}
        points={[
          { rank: 9, cumulativeShare: 80 },
          { rank: 100, cumulativeShare: 100 },
        ]}
        subject="products"
      />,
    );

    expect(screen.getByText('9 товарів (9 %)')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Хто робить оборот' })).toBeTruthy();
    expect(screen.getByText('B · Середні')).toBeTruthy();
  });
});

describe('ConcentrationCard', () => {
  it('shows the top-10 share, last year in the warning color and the top buyers', () => {
    render(<ConcentrationCard value={concentration} />);

    expect(screen.getAllByText('46 %')).toHaveLength(2);
    expect(screen.getByText('Решта 512')).toBeTruthy();
    expect(screen.getByText('торік 39 %').closest('.MuiChip-colorWarning')).toBeTruthy();
    expect(screen.getByText('ТОВ «Будмаркет»')).toBeTruthy();
    expect(charts.pie).toHaveBeenCalled();
  });

  it('keeps last year plain when the share fell', () => {
    render(<ConcentrationCard value={{ ...concentration, lastYearTop10Share: 50 }} />);

    expect(screen.getByText('торік 50 %').closest('.MuiChip-colorWarning')).toBeNull();
  });
});
