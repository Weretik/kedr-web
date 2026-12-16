import { describe, expect, it } from 'vitest';

import { describeUploadedMonth } from './upload-text';

describe('describeUploadedMonth', () => {
  it('names the month, its period, whether it replaced the old file and its lines', () => {
    expect(
      describeUploadedMonth({
        month: '2026-12-01',
        periodFrom: '2026-12-01',
        periodTo: '2026-12-16',
        replaced: true,
        lines: 120,
      }),
    ).toBe('Грудень 2026 (01.12.2026 – 16.12.2026): замінено, рядків 120');
  });
});
