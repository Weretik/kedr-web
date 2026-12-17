import { describe, expect, it } from 'vitest';

import { matchVerdictLabels, nameDifference } from './name-difference';

describe('nameDifference', () => {
  it('marks the words the movement name adds and calls an extra brand word the same product', () => {
    const result = nameDifference(
      'накл. поворотна на фіксатор BK 0605-AL-Black mat NO NAME (шт.)',
      'KEDR накл. поворотна на фіксатор BK 0605-AL-Black mat (шт.)',
    );
    expect(result.words.filter((word) => word.differs).map((word) => word.text)).toEqual(['KEDR']);
    expect(result.verdict).toBe('same');
  });

  it('sees another size, another color and an extra word', () => {
    expect(
      nameDifference(
        'CLASS Ущільнювач PU V 12*8mm (чорний 600 м)',
        'CLASS Ущільнювач PU V 13*9mm (чорний 600 м)',
      ).verdict,
    ).toBe('size');
    expect(
      nameDifference('CLASS Замок врізний 2223-M70 AB (A)', 'CLASS Замок врізний 2223-M70 G (A)')
        .verdict,
    ).toBe('color');
    expect(
      nameDifference(
        'CLASS Ущільнювач PU V 12*8mm (графіт 600 м)',
        'CLASS Ущільнювач PU V 12*8mm (графіт 600 м) SOFT',
      ).verdict,
    ).toBe('extra');
  });

  it('labels every verdict', () => {
    expect(matchVerdictLabels.size).toBe('інший розмір або модель');
    expect(matchVerdictLabels.same).toBe('');
  });
});
