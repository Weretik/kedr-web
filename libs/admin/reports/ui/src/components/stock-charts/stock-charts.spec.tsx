import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { BarsLineChart } from './bars-line-chart';
import { FillBar } from './fill-bar';
import { MiniBars } from './mini-bars';
import { StockLine } from './stock-line';

const charts = vi.hoisted(() => ({ container: vi.fn(), reference: vi.fn() }));

vi.mock('@mui/x-charts/ChartsContainer', () => ({
  ChartsContainer: (props: { children?: unknown }) => {
    charts.container(props);
    return <div data-testid="chart">{props.children as never}</div>;
  },
}));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: (props: { label: string }) => {
    charts.reference(props);
    return <span>{props.label}</span>;
  },
}));
vi.mock('@mui/x-charts/BarChart', () => ({ BarPlot: () => null }));
vi.mock('@mui/x-charts/LineChart', () => ({ LinePlot: () => null, MarkPlot: () => null }));
vi.mock('@mui/x-charts/ChartsXAxis', () => ({ ChartsXAxis: () => null }));
vi.mock('@mui/x-charts/ChartsYAxis', () => ({ ChartsYAxis: () => null }));
vi.mock('@mui/x-charts/ChartsTooltip', () => ({ ChartsTooltip: () => null }));
vi.mock('@mui/x-charts/ChartsAxisHighlight', () => ({ ChartsAxisHighlight: () => null }));

describe('BarsLineChart', () => {
  it('puts the line on its own right scale and animates series by their data attribute', () => {
    render(
      <BarsLineChart
        bars={[{ id: 'now', label: 'продано', color: 'green', data: [1, 2] }]}
        blinking={['now']}
        label="Продажі"
        labels={['лис', 'гру']}
        line={{ label: 'залишок', data: [5, 4], color: 'blue', format: String }}
        marks={[{ at: 'гру', text: '+40 шт', color: 'blue' }]}
        reference={{ value: 2, text: 'зазвичай 2', color: 'yellow' }}
      />,
    );
    const props = charts.container.mock.calls[0]?.[0];
    expect(props.series.map((item: { id: string }) => item.id)).toEqual(['now', 'line']);
    expect(props.yAxis[1]).toMatchObject({ id: 'right', position: 'right' });
    expect(Object.keys(props.sx)).toEqual(['& [data-series="now"]', '& .MuiBarLabel-root']);
    expect(props.series[0].barLabel).toBeUndefined();
    expect(screen.getByText('зазвичай 2')).toBeTruthy();
    expect(screen.getByText('+40 шт')).toBeTruthy();
  });

  it('writes large white numbers inside the bars that are big enough', () => {
    charts.container.mockClear();
    render(
      <BarsLineChart
        bars={[{ id: 'now', label: 'продано', color: 'green', data: [12, 3] }]}
        label="Продажі"
        labels={['лис', 'гру']}
        numbers={String}
      />,
    );
    const props = charts.container.mock.calls[0]?.[0];
    const label = props.series[0].barLabel;
    expect(label({ value: 12 }, { bar: { width: 40, height: 80 } })).toBe('12');
    expect(label({ value: 3 }, { bar: { width: 40, height: 8 } })).toBeNull();
    expect(props.sx['& .MuiBarLabel-root']).toMatchObject({ fill: '#fff' });
  });
});

describe('small charts', () => {
  it('read out their label instead of the drawing', () => {
    render(
      <>
        <MiniBars
          colorOf={() => 'green'}
          emptyColor="grey"
          label="Продажі по місяцях"
          values={[1, null, 3]}
        />
        <StockLine blink label="Залишок" values={[3, 0, 2]} />
        <FillBar color="green" percent={40} track="grey" />
      </>,
    );
    expect(screen.getByRole('img', { name: 'Продажі по місяцях' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Залишок' })).toBeTruthy();
  });
});
