import { describe, expect, it } from 'vitest';

import {
  buyBeforeLabel,
  buyMonth,
  dataYearsLabel,
  peakLabel,
  runningMonthCard,
  seasonSentence,
  soonHint,
  soonTitle,
  timesLabel,
} from './season-labels';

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

    expect(soonTitle(soon, 1)).toBe('Скоро сезон — закупити до лютого');
    expect(soonHint(soon[1]!)).toBe('пік бер–кві · +48 %');
  });
});

describe('soonTitle over the new year', () => {
  it('takes December before January', () => {
    expect(
      soonTitle(
        [
          { peakFrom: 1, peakTo: 2, peakIndex: 1.5, buyBefore: 12 },
          { peakFrom: 12, peakTo: 1, peakIndex: 1.4, buyBefore: 11 },
        ],
        10,
      ),
    ).toBe('Скоро сезон — закупити до листопада');
  });
});

describe('soonTitle in the month to buy in', () => {
  const january = { peakFrom: 1, peakTo: 2, peakIndex: 1.5, buyBefore: 12 };

  it('never names the running month: in December it names the coming January', () => {
    expect(soonTitle([january], 12)).toBe('Скоро сезон — закупити до січня');
    expect(buyMonth(january, 11)).toBe(12);
  });

  it('names the peak start or its second month once the buy month has passed', () => {
    expect(buyMonth({ ...january, peakFrom: 2, peakTo: 3, buyBefore: 1 }, 1)).toBe(2);
    expect(buyMonth(january, 1)).toBe(2);
  });

  it('takes the nearest month ahead of the running one', () => {
    const february = { peakFrom: 2, peakTo: 3, peakIndex: 1.3, buyBefore: 1 };
    expect(soonTitle([february, january], 12)).toBe('Скоро сезон — закупити до січня');
  });
});

describe('runningMonthCard', () => {
  it('marks the running month incomplete and compares it on whole months', () => {
    expect(runningMonthCard({ month: 12, percent: -23 })).toEqual({
      value: 'Грудень (неповний)',
      note: 'зазвичай −23 % до звичайного місяця',
    });
  });

  it('says the month is not over when no whole month of it is stored', () => {
    expect(runningMonthCard({ month: 12, percent: null }).note).toBe('ще не закінчився');
  });
});

describe('dataYearsLabel', () => {
  it('names the first and the last year of the stored whole months', () => {
    expect(dataYearsLabel('2025-01-01', '2026-11-01')).toBe('2025 – 2026');
    expect(dataYearsLabel('2026-01-01', '2026-11-01')).toBe('2026');
    expect(dataYearsLabel(null, null)).toBe('');
  });
});

describe('seasonSentence', () => {
  it('says until when to buy and how much the peak beats a usual month', () => {
    expect(seasonSentence({ peakFrom: 2, peakTo: 3, peakIndex: 3.9, buyBefore: 1 })).toEqual({
      buy: 'Закупити до січня.',
      why: 'У лютому–березні продають у 3,9 раза більше, ніж у звичайний місяць.',
    });
    expect(timesLabel(1.48)).toBe('на 48 % більше');
  });
});
