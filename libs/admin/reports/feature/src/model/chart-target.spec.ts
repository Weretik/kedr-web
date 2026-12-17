import { describe, expect, it } from 'vitest';

import { chartTargetOf } from './chart-target';

describe('chartTargetOf', () => {
  it('opens «Графік» of a buyer by its key and name', () => {
    const target = chartTargetOf({ key: 'оріон', name: 'Оріон', code: '1' }, 'buyers');

    expect(target.subject).toBe('buyers');
    expect(target.row).toMatchObject({ key: 'оріон', name: 'Оріон', code: '1' });
  });
});
