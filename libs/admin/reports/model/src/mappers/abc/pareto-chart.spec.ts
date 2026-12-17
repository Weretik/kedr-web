import { describe, expect, it } from 'vitest';

import { paretoChartData } from './pareto-chart';

describe('paretoChartData', () => {
  it('turns the cumulative points into bars colored by class and the cumulative line', () => {
    const data = paretoChartData([
      { rank: 1, cumulativeShare: 50 },
      { rank: 2, cumulativeShare: 82 },
      { rank: 4, cumulativeShare: 96 },
      { rank: 5, cumulativeShare: 100 },
    ]);

    expect(data.labels).toEqual(['1', '2', '4', '5']);
    expect(data.cumulative).toEqual([50, 82, 96, 100]);
    // A while the share before the row is under 80 %, B under 95 %, C the rest.
    expect(data.bars.A).toEqual([50, 32, null, null]);
    expect(data.bars.B).toEqual([null, null, 7, null]);
    expect(data.bars.C).toEqual([null, null, null, 4]);
  });

  it('gives nothing to draw for an empty period', () => {
    expect(paretoChartData([]).labels).toEqual([]);
  });
});
