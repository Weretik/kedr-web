import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SiteModelDocumentsCard } from './site-model-documents-card';

describe('SiteModelDocumentsCard', () => {
  it('lists the files with their titles, size, and a link', () => {
    render(
      <SiteModelDocumentsCard
        documents={[
          {
            id: 1,
            fileId: 11,
            titleUk: 'Паспорт',
            titleRu: '',
            fileName: 'a.pdf',
            sizeBytes: 2048,
            url: 'https://cdn.example/a.pdf',
          },
        ]}
      />,
    );
    expect(screen.getByText('Як українською')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Відкрити «Паспорт»' }).getAttribute('href')).toBe(
      'https://cdn.example/a.pdf',
    );
    expect(screen.getByText(/PDF · 2 КБ/)).toBeTruthy();
  });

  it('says when there are no files', () => {
    render(<SiteModelDocumentsCard documents={[]} />);
    expect(screen.getByText(/Файлів немає/)).toBeTruthy();
    expect(screen.queryByRole('table')).toBeNull();
  });
});
