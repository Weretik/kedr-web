import { describe, expect, it } from 'vitest';

import { heatCell, overallBars, seasonFigures } from './season-heat';

describe('season heat', () => {
  it('marks a strong month with its percent above the mean', () => {
    expect(heatCell(1.52)).toEqual({ level: 'strong', text: '+52 %' });
    expect(heatCell(1.25)).toEqual({ level: 'strong', text: '+25 %' });
  });

  it('keeps the other months without text: above the mean or weak', () => {
    expect(heatCell(1.1)).toEqual({ level: 'above', text: '' });
    expect(heatCell(1)).toEqual({ level: 'above', text: '' });
    expect(heatCell(0.4)).toEqual({ level: 'weak', text: '' });
  });

  it('turns the overall indexes into twelve month bars against the average', () => {
    const bars = overallBars([
      0.72, 0.78, 1.05, 1.22, 1.28, 1.08, 0.92, 0.95, 1.12, 1.15, 1.02, 0.71,
    ]);

    expect(bars).toHaveLength(12);
    expect(bars[0]).toEqual({ label: 'січ', percent: -28, level: 'below', text: '−28 %' });
    expect(bars[2]).toEqual({ label: 'бер', percent: 5, level: 'above', text: '+5 %' });
    expect(bars[4]).toEqual({ label: 'тра', percent: 28, level: 'strong', text: '+28 %' });
  });
});

describe('seasonFigures', () => {
  it('finds the strongest, the weakest and the current month', () => {
    const overall = [0.93, 0.82, 1, 1, 1, 1, 1.12, 1, 1.22, 1, 1, 0.77];
    expect(seasonFigures(overall, 12)).toEqual({
      strongest: { month: 9, percent: 22 },
      weakest: { month: 12, percent: -23 },
      current: { month: 12, percent: -23 },
    });
  });
});
