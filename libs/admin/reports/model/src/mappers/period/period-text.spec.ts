import { describe, expect, it } from 'vitest';

import { monthOptionLabel, periodFor, periodPlate, periodShort } from './period-text';

const november = { kind: 'month', year: 2026, from: '2026-11-01', to: '2026-11-01' } as const;
const janToNov = { kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' } as const;
const marToMay = { kind: 'year', year: 2026, from: '2026-03-01', to: '2026-05-01' } as const;

describe('period texts', () => {
  it('says in words what is compared', () => {
    expect(periodPlate(november)).toEqual({
      title: 'Листопад 2026',
      compare: 'проти листопада 2025',
    });
    expect(periodPlate(janToNov)).toEqual({
      title: 'Січень – листопад 2026',
      compare: 'проти січня – листопада 2025',
    });
  });

  it('says when last year is missing', () => {
    expect(periodPlate(november, false).compare).toBe('минулого року ще немає');
  });

  it('names the period in block titles and cards', () => {
    expect(periodFor(november)).toBe('за листопад');
    expect(periodFor(janToNov)).toBe('за 2026');
    expect(periodFor(marToMay)).toBe('за бер – тра 2026');
    expect(periodShort(november)).toBe('листопад 2026');
    expect(periodShort(janToNov)).toBe('січ – лис 2026');
  });

  it('marks a running month', () => {
    expect(monthOptionLabel({ month: '2026-12-01', isWholeMonth: false })).toBe(
      'Грудень (неповний)',
    );
    expect(monthOptionLabel({ month: '2026-11-01', isWholeMonth: true })).toBe('Листопад');
  });
});
