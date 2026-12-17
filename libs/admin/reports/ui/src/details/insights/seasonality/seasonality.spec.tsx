import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HeatLegend } from './heat-legend';
import { OverallSeasonChart } from './overall-season-chart';
import { SeasonTable } from './season-table';
import { SoonBanner } from './soon-banner';

const charts = vi.hoisted(() => ({ bar: vi.fn() }));

vi.mock('@mui/x-charts/BarChart', () => ({
  BarChart: (props: { children?: unknown }) => {
    charts.bar(props);
    return <div>{props.children as never}</div>;
  },
}));
vi.mock('@mui/x-charts/ChartsReferenceLine', () => ({
  ChartsReferenceLine: (props: { label: string }) => <span>{props.label}</span>,
}));

const product = (key: string, peakFrom: number) => ({
  key,
  name: `Товар ${key}`,
  code: '27618',
  index: [0.5, 1.1, 1.31, 1.44, 1, 1, 1, 1, 1, 1, 1, 0.6],
  peakFrom,
  peakTo: peakFrom + 1,
  peakIndex: 1.48,
  buyBefore: peakFrom - 1,
});

describe('SoonBanner', () => {
  it('names the buy month, shows three pills and opens the rest', () => {
    const soon = ['a', 'b', 'c', 'd'].map((key) => product(key, 3));
    render(<SoonBanner soon={soon} total={12} />);

    expect(screen.getByText('Скоро сезон — закупити до лютого:')).toBeTruthy();
    expect(screen.getAllByText('пік бер–кві · +48 %')).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Ще 9' }));
    expect(screen.getAllByText('пік бер–кві · +48 %')).toHaveLength(4);
  });
});

describe('OverallSeasonChart', () => {
  it('puts each month in its color series against the average line', () => {
    render(<OverallSeasonChart overall={[0.72, 1.05, 1.28, 1, 1, 1, 1, 1, 1, 1, 1, 1]} />);

    expect(screen.getByText('середній місяць')).toBeTruthy();
    const { series } = charts.bar.mock.lastCall?.[0] as {
      series: { id: string; data: unknown[] }[];
    };
    expect(series.find((item) => item.id === 'strong')?.data.slice(0, 3)).toEqual([
      null,
      null,
      128,
    ]);
    expect(series.find((item) => item.id === 'below')?.data[0]).toBe(72);
  });
});

describe('SeasonTable', () => {
  it('shows the heat cells, the peak and the buy month, the soon one marked', () => {
    render(<SeasonTable emptyText="—" rows={[product('a', 3)]} soonKeys={new Set(['a'])} />);
    render(<HeatLegend />);

    expect(screen.getByRole('img', { name: 'кві: +44 %' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'січ: слабкий' })).toBeTruthy();
    expect(screen.getByText('бер–кві')).toBeTruthy();
    expect(screen.getByText('до лютого').closest('.MuiChip-colorWarning')).toBeTruthy();
    expect(screen.getByText('вище середнього')).toBeTruthy();
  });
});
