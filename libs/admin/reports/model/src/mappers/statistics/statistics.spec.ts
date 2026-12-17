import { describe, expect, it } from 'vitest';

import { lineAxisRange } from './axis-range';
import { mean, meanAndMedian, median } from './month-statistics';

describe('month statistics', () => {
  it('takes the middle value, so one spike does not lift it', () => {
    expect(median([100, 90, 110, 500, 100])).toBe(100);
    expect(mean([100, 90, 110, 500, 100])).toBe(180);
    expect(median([4, 1, 2, 3])).toBe(2.5);
    expect(median([])).toBeNull();
  });

  it('needs two months to give both', () => {
    expect(meanAndMedian([10, null, 30])).toEqual({ mean: 20, median: 20 });
    expect(meanAndMedian([10, null])).toBeNull();
  });
});

describe('lineAxisRange', () => {
  it('fits the values instead of starting at zero', () => {
    expect(lineAxisRange([418_000, 670_000, null, 505_000])).toEqual({
      min: 350_000,
      max: 700_000,
    });
  });

  it('never goes below zero and has nothing without values', () => {
    expect(lineAxisRange([0, 10])?.min).toBe(0);
    expect(lineAxisRange([null])).toBeNull();
  });
});
