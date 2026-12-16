import { ThemeProvider, createTheme } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeviationChart } from './deviation-chart';
import { MonthTurnoverChart } from './month-turnover-chart';
import { OverviewTurnoverChart } from './overview-turnover-chart';
import { SalesSparkline } from './sales-sparkline';

const charts = vi.hoisted(() => ({
  bar: vi.fn(),
  spark: vi.fn(),
  line: vi.fn(),
  lineChart: vi.fn(),
}));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: (props: { children?: unknown }) => {
    charts.bar(props);
    return <div data-testid="bar-chart">{props.children as never}</div>;
  },
}));
vi.mock('@mui/x-charts/LineChart', () => ({
  LineChart: (props: { children?: unknown }) => {
    charts.lineChart(props);
    return <div data-testid="line-chart">{props.children as never}</div>;
  },
}));
vi.mock('@mui/x-charts/SparkLineChart', () => ({
  SparkLineChart: (props: unknown) => {
    charts.spark(props);
    return null;
  },
}));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: (props: { label: string }) => {
    charts.line(props);
    return <span>{props.label}</span>;
  },
}));

describe('MonthTurnoverChart', () => {
  it('draws only the dollar turnover', () => {
    render(
      <MonthTurnoverChart
        months={['2026-11-01', '2026-12-01']}
        totals={[
          {
            month: '2026-12-01',
            quantity: 3,
            turnover: [
              { currency: 'USD', amount: 7 },
              { currency: 'UAH', amount: 400 },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByRole('figure', { name: 'Оборот по місяцях, $' })).toBeTruthy();
    expect(screen.queryByText(/грн/)).toBeNull();
    expect(charts.bar).toHaveBeenCalledWith(
      expect.objectContaining({ series: [expect.objectContaining({ data: [0, 7] })] }),
    );
  });

  it('paints the bars in the theme primary color and keeps axis labels short', () => {
    render(
      <ThemeProvider theme={createTheme({ palette: { primary: { main: '#3FA435' } } })}>
        <MonthTurnoverChart
          months={['2026-12-01']}
          totals={[
            { month: '2026-12-01', quantity: 1, turnover: [{ currency: 'USD', amount: 9 }] },
          ]}
        />
      </ThemeProvider>,
    );

    expect(charts.bar).toHaveBeenLastCalledWith(
      expect.objectContaining({
        series: [expect.objectContaining({ color: '#3FA435' })],
        yAxis: [expect.objectContaining({ width: 64 })],
      }),
    );
  });

  it('draws nothing without sales', () => {
    const { container } = render(<MonthTurnoverChart months={['2026-12-01']} totals={[]} />);
    expect(container.innerHTML).toBe('');
  });
});

describe('SalesSparkline', () => {
  it('draws a line of at least two months and names it', () => {
    render(<SalesSparkline label="Динаміка: Ручка" values={[1, 0, 4]} />);

    expect(screen.getByRole('img', { name: 'Динаміка: Ручка' })).toBeTruthy();
    expect(charts.spark).toHaveBeenCalledWith(expect.objectContaining({ data: [1, 0, 4] }));
  });
});

describe('DeviationChart', () => {
  it('marks the chosen month red when it fell and draws the usual line', () => {
    render(
      <DeviationChart
        data={{ labels: ['лис 26', 'гру 26'], selected: 'гру 26', usual: 12, values: [10, 3] }}
        fell
        format={(value) => `${value} шт`}
      />,
    );

    expect(screen.getByText('зазвичай 12 шт')).toBeTruthy();
    expect(charts.line).toHaveBeenCalledWith(expect.objectContaining({ y: 12 }));
  });
});

describe('OverviewTurnoverChart', () => {
  it('draws this year, the dotted running month and last year, with the usual line', () => {
    render(
      <OverviewTurnoverChart
        data={{
          current: [10, null],
          hasLastYear: true,
          labels: ['січ', 'лют'],
          lastYear: [8, 9],
          projection: [10, 12],
          selected: 1,
          usual: 11,
          year: 2026,
        }}
      />,
    );

    expect(charts.lineChart).toHaveBeenCalledWith(
      expect.objectContaining({
        series: [
          expect.objectContaining({ label: '2026' }),
          expect.objectContaining({ id: 'projection' }),
          expect.objectContaining({ label: '2025' }),
        ],
      }),
    );
    expect(screen.getByText(/зазвичай 11/)).toBeTruthy();
  });
});
