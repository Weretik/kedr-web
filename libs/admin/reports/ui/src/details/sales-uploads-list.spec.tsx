import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SalesUploadsList } from './sales-uploads-list';

import type { SalesUpload } from '@admin/reports/model';

const upload = (patch: Partial<SalesUpload>): SalesUpload => ({
  id: 'a',
  fileName: 'Sale Kedr.xlsx',
  size: 1024,
  source: 'admin',
  status: 'queued',
  receivedAt: '2026-12-16T18:00:00Z',
  finishedAt: null,
  error: null,
  result: null,
  ...patch,
});

describe('SalesUploadsList', () => {
  it('shows a waiting file, the reason of a refused one and a file from the script', () => {
    render(
      <SalesUploadsList
        uploads={[
          upload({ id: 'a', status: 'processing', source: 'key' }),
          upload({ id: 'b', status: 'failed', error: 'У звіті немає періоду.' }),
        ]}
      />,
    );

    expect(screen.getByText('Обробляється')).toBeTruthy();
    expect(screen.getByText('зі скрипта')).toBeTruthy();
    expect(screen.getByText('У звіті немає періоду.')).toBeTruthy();
  });

  it('says when nothing was uploaded yet', () => {
    render(<SalesUploadsList uploads={[]} />);

    expect(screen.getByText('Ще не завантажено жодного файлу.')).toBeTruthy();
  });
});
