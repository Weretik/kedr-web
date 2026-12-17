import { ThemeProvider, createTheme } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeviationChart } from './deviation-chart';
import { OverviewTurnoverChart } from './overview-turnover-chart';
import { SalesSparkline } from './sales-sparkline';
import { YearSalesChart } from './year-sales-chart';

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
vi.mock('@mui/x-charts/hooks', () => ({
  useXScale: () => (label: string) => (label === 'лют' ? 40 : 0),
  useYScale: () => (value: number) => 100 - value,
}));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: (props: { label: string }) => {
    charts.line(props);
    return <span>{props.label}</span>;
  },
}));

const data = {
  labels: ['лис', 'гру'],
  current: [70, 12],
  lastYear: [50, null],
  hasLastYear: true,
  running: 1,
};

describe('YearSalesChart', () => {
  it('puts last year in grey next to this year in the theme green, the running month apart', () => {
    render(
      <ThemeProvider
        theme={createTheme({
          palette: { primary: { main: '#3FA435' }, text: { disabled: '#999' } },
        })}
      >
        <YearSalesChart data={data} measure="turnover" year={2026} />
      </ThemeProvider>,
    );

    expect(charts.bar).toHaveBeenLastCalledWith(
      expect.objectContaining({
        'aria-label': 'Оборот по місяцях, $',
        series: [
          expect.objectContaining({ color: '#999', data: [50, null], label: '2025' }),
          expect.objectContaining({ color: '#3FA435', data: [70, null], label: '2026' }),
          expect.objectContaining({ data: [null, 12], id: 'running', stack: 'current' }),
        ],
        yAxis: [expect.objectContaining({ width: 64 })],
      }),
    );
  });

  it('draws only this year when last year is not stored and every month is whole', () => {
    render(
      <YearSalesChart
        data={{ ...data, lastYear: [null, null], hasLastYear: false, running: -1 }}
        measure="quantity"
        year={2026}
      />,
    );

    expect(charts.bar).toHaveBeenLastCalledWith(
      expect.objectContaining({
        'aria-label': 'Кількість по місяцях, шт.',
        series: [expect.objectContaining({ data: [70, 12], label: '2026' })],
      }),
    );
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
  it('paints the lowest month red, the highest green, labels every month, draws the usual line', () => {
    render(
      <ThemeProvider
        theme={createTheme({
          palette: { primary: { main: '#3FA435' }, error: { main: '#B42318' } },
        })}
      >
        <DeviationChart
          data={{
            labels: ['жов', 'лис', 'гру'],
            selected: 'лис',
            lowest: 'гру',
            highest: 'жов',
            running: '',
            usual: 12,
            mean: 11,
            values: [20, 10, 3],
            manyYears: false,
          }}
          format={(value) => `${value} шт`}
        />
      </ThemeProvider>,
    );

    const axis = charts.bar.mock.lastCall?.[0].xAxis[0];
    expect(axis.colorMap.values).toEqual(['', 'гру', 'жов', 'лис']);
    expect(axis.colorMap.colors.slice(1, 3)).toEqual(['#B42318', '#3FA435']);
    expect(axis.tickLabelInterval()).toBe(true);

    // The median («зазвичай») and the average, each its own line (owner 2026-12-17).
    expect(screen.getByText('медіана 12 шт')).toBeTruthy();
    expect(screen.getByText('середнє 11 шт')).toBeTruthy();
    expect(charts.line).toHaveBeenCalledWith(expect.objectContaining({ y: 12 }));
    expect(charts.line).toHaveBeenCalledWith(expect.objectContaining({ y: 11 }));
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
          mean: 10,
          year: 2026,
        }}
      />,
    );

    expect(charts.lineChart).toHaveBeenCalledWith(
      expect.objectContaining({
        series: [
          expect.objectContaining({ label: '2026' }),
          expect.objectContaining({ id: 'projection', label: 'лютий на повний місяць' }),
          expect.objectContaining({ label: '2025' }),
        ],
      }),
    );
    // The legend names every line, «зазвичай» with its number; the tooltip names the month in full.
    expect(screen.getByText('2026')).toBeTruthy();
    expect(screen.getByText('лютий на повний місяць')).toBeTruthy();
    expect(screen.getByText(/медіана 11/)).toBeTruthy();
    expect(screen.getByText(/середнє 10/)).toBeTruthy();
    const props = charts.lineChart.mock.calls[charts.lineChart.mock.calls.length - 1]?.[0] as {
      xAxis: { valueFormatter: (label: string, context: { location: string }) => string }[];
    };
    expect(props.xAxis[0]?.valueFormatter('лют', { location: 'tooltip' })).toBe('Лютий 2026');
    expect(props.xAxis[0]?.valueFormatter('лют', { location: 'tick' })).toBe('лют');
    const points = document.querySelectorAll('circle');
    expect(points).toHaveLength(2);
    expect(points[1]?.getAttribute('cx')).toBe('40');
    expect(points[1]?.getAttribute('cy')).toBe('88');
  });
});
