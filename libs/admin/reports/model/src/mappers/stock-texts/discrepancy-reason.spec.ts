import { describe, expect, it } from 'vitest';

import { discrepancyReason } from './discrepancy-reason';

describe('discrepancyReason', () => {
  it('words the reason the backend found', () => {
    expect(discrepancyReason({ reason: 'soldWithoutOut' })).toBe(
      'Продано, а розходу немає — можливо, продається під іншим кодом',
    );
    expect(discrepancyReason({ reason: 'moreSold' })).toBe(
      'Продано більше, ніж розхід — можливо, частина під іншим кодом',
    );
    expect(discrepancyReason({ reason: 'bigOutWithoutSale' })).toBe(
      'Великий розхід без продажу — повернення постачальнику або переміщення',
    );
    expect(discrepancyReason({ reason: 'moreOut' })).toBe(
      'Розхід більший за продаж — списання або виправлення документа',
    );
  });
});
