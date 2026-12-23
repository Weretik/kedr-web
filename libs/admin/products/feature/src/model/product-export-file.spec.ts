import { expect, it } from 'vitest';

import { productExportFileName } from './product-export-file';

it('names the file by the Kyiv day, not the UTC one', () => {
  expect(productExportFileName(new Date('2026-12-23T23:30:00Z'))).toBe(
    'kedr-tovary-2026-12-24.xlsx',
  );
});
