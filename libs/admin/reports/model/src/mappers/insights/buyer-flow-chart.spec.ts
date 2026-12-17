import { describe, expect, it } from 'vitest';

import { buyerFlowChartData } from './buyer-flow-chart';

describe('buyerFlowChartData', () => {
  it('puts new buyers up, lost ones down and marks the running month', () => {
    expect(
      buyerFlowChartData(
        [
          { month: '2026-11-01', new: 3, lost: 2 },
          { month: '2026-12-01', new: 1, lost: 0 },
        ],
        '2026-12-16',
      ),
    ).toEqual({
      labels: ['лис', 'гру'],
      newValues: [3, 1],
      lostValues: [-2, 0],
      differences: { лис: '+1', гру: '+1' },
      running: 'гру',
    });
  });

  it('labels months of two years with the year', () => {
    const data = buyerFlowChartData(
      [
        { month: '2025-12-01', new: 1, lost: 1 },
        { month: '2026-01-01', new: 1, lost: 1 },
      ],
      null,
    );
    expect(data.labels).toEqual(['гру 25', 'січ 26']);
    expect(data.running).toBeNull();
  });
});
