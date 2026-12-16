import { describe, expect, it } from 'vitest';

import { deviationThresholdIssue } from './threshold-rules';

describe('deviationThresholdIssue', () => {
  it('accepts a whole percent from 5 to 300', () => {
    expect(deviationThresholdIssue(30)).toBeNull();
    expect(deviationThresholdIssue(5)).toBeNull();
    expect(deviationThresholdIssue(300)).toBeNull();
  });

  it('explains a threshold out of range or not a number', () => {
    expect(deviationThresholdIssue(4)).toBe('Поріг — від 5 до 300 %.');
    expect(deviationThresholdIssue(301)).toBe('Поріг — від 5 до 300 %.');
    expect(deviationThresholdIssue(Number.NaN)).toBe('Вкажіть поріг у відсотках.');
  });
});
