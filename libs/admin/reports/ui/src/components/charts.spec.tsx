import { ThemeProvider, createTheme } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DeviationChart } from './deviation-chart';
import { MonthTurnoverChart } from './month-turnover-chart';
import { SalesSparkline } from './sales-sparkline';

const charts = vi.hoisted(() => ({ bar: vi.fn(), spark: vi.fn(), line: vi.fn() }));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: (props: { children?: unknown }) => {
    charts.bar(props);
    return <div data-testid="bar-chart">{props.children as never}</div>;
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
  it('draws hryvnias and dollars as separate charts', () => {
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

    expect(screen.getByRole('figure', { name: 'Оборот по місяцях, грн' })).toBeTruthy();
    expect(screen.getByRole('figure', { name: 'Оборот по місяцях, USD' })).toBeTruthy();
    expect(charts.bar).toHaveBeenCalledWith(
      expect.objectContaining({ series: [expect.objectContaining({ data: [0, 400] })] }),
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
  it('shows the usual line in the row currency', () => {
    render(
      <DeviationChart
        currency="USD"
        data={{ months: ['2026-11-01', '2026-12-01'], values: [10, 3], usual: 12 }}
        measure="turnover"
      />,
    );

    expect(screen.getByText(/Зазвичай: 12,00 USD/)).toBeTruthy();
    expect(charts.line).toHaveBeenCalledWith(expect.objectContaining({ y: 12 }));
  });
});
