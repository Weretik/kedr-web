import { describe, expect, it } from 'vitest';

import { buyBeforeLabel, dataYearsLabel, peakLabel, soonHint, soonTitle } from './season-labels';

describe('season labels', () => {
  it('names the peak by its two months, wrapping December to January', () => {
    expect(peakLabel(3, 4)).toBe('бер–кві');
    expect(peakLabel(12, 1)).toBe('гру–січ');
  });

  it('says until which month to buy', () => {
    expect(buyBeforeLabel(2)).toBe('до лютого');
    expect(buyBeforeLabel(11)).toBe('до листопада');
  });

  it('writes the soon banner with the earliest buy month and a pill hint', () => {
    const soon = [
      { peakFrom: 4, peakTo: 5, peakIndex: 1.41, buyBefore: 3 },
      { peakFrom: 3, peakTo: 4, peakIndex: 1.48, buyBefore: 2 },
    ];

    expect(soonTitle(soon)).toBe('Скоро сезон — закупити до лютого');
    expect(soonHint(soon[1]!)).toBe('пік бер–кві · +48 %');
  });
});

describe('soonTitle over the new year', () => {
  it('takes December before January', () => {
    expect(
      soonTitle([
        { peakFrom: 1, peakTo: 2, peakIndex: 1.5, buyBefore: 12 },
        { peakFrom: 12, peakTo: 1, peakIndex: 1.4, buyBefore: 11 },
      ]),
    ).toBe('Скоро сезон — закупити до листопада');
  });
});

describe('dataYearsLabel', () => {
  it('lists every year of the stored whole months', () => {
    expect(dataYearsLabel('2025-01-01', '2026-11-01')).toBe('2025 + 2026');
    expect(dataYearsLabel('2026-01-01', '2026-11-01')).toBe('2026');
    expect(dataYearsLabel(null, null)).toBe('');
  });
});
