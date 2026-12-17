import { describe, expect, it } from 'vitest';

import { discrepancyReason } from './discrepancy-reason';

const row = (outgoing: number, sold: number, months = 1) => ({
  outgoing,
  sold,
  difference: outgoing - sold,
  months: Array.from({ length: months }, () => ({ month: '2026-01-01', outgoing, sold })),
});

describe('discrepancyReason', () => {
  it('names the likely reason of a difference', () => {
    expect(discrepancyReason(row(0, 344, 11))).toBe(
      'Продано, а розходу немає — можливо, продається під іншим кодом',
    );
    expect(discrepancyReason(row(10, 30))).toBe(
      'Продано більше, ніж розхід — можливо, частина під іншим кодом',
    );
    expect(discrepancyReason(row(500, 0))).toBe(
      'Великий розхід без продажу — повернення постачальнику або переміщення',
    );
    expect(discrepancyReason(row(3, 1, 2))).toBe(
      'Розхід більший за продаж — списання або виправлення документа',
    );
  });
});
