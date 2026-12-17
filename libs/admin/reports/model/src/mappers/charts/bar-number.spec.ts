import { describe, expect, it } from 'vitest';

import { barNumber } from './bar-number';

describe('barNumber', () => {
  it('writes the number inside a bar wide and tall enough for it', () => {
    expect(barNumber(1240, { width: 48, height: 60 }, String)).toBe('1240');
  });

  it('leaves narrow, low and empty bars without a number', () => {
    expect(barNumber(1240, { width: 20, height: 60 }, String)).toBeNull();
    expect(barNumber(12, { width: 48, height: 12 }, String)).toBeNull();
    expect(barNumber(0, { width: 48, height: 60 }, String)).toBeNull();
    expect(barNumber(null, { width: 48, height: 60 }, String)).toBeNull();
  });
});
