import { describe, expect, it } from 'vitest';

import { paretoChartData } from './pareto-chart';

const classes = [
  { class: 'A' as const, count: 10, turnover: 800, share: 80 },
  { class: 'B' as const, count: 15, turnover: 150, share: 15 },
  { class: 'C' as const, count: 75, turnover: 50, share: 5 },
];

describe('paretoChartData', () => {
  it('puts the curve over the share of rows and the class zones under it', () => {
    const data = paretoChartData(
      [
        { rank: 10, cumulativeShare: 80 },
        { rank: 25, cumulativeShare: 95 },
        { rank: 100, cumulativeShare: 100 },
      ],
      classes,
    );

    expect(data.curve).toEqual([
      { x: 0, y: 0 },
      { x: 10, y: 80 },
      { x: 25, y: 95 },
      { x: 100, y: 100 },
    ]);
    expect(data.zones).toEqual([
      { name: 'A', from: 0, to: 10 },
      { name: 'B', from: 10, to: 25 },
      { name: 'C', from: 25, to: 100 },
    ]);
    expect(data.aRowShare).toBe(10);
  });

  it('draws nothing without rows', () => {
    expect(paretoChartData([], []).curve).toEqual([]);
  });
});
