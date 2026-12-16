import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesUploadsPage } from './sales-uploads-page';

const api = vi.hoisted(() => ({
  upload: vi.fn(),
  months: vi.fn(),
  key: vi.fn(),
  createKey: vi.fn(),
  revokeKey: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useUploadSalesMonthMutation: () => [api.upload, { isLoading: false }],
  useGetUploadKeyQuery: api.key,
  useCreateUploadKeyMutation: () => [api.createKey, { isLoading: false }],
  useRevokeUploadKeyMutation: () => [api.revokeKey, { isLoading: false }],
}));

const renderPage = () =>
  render(
    <MemoryRouter>
      <SalesUploadsPage />
    </MemoryRouter>,
  );

const chooseAndUpload = () => {
  fireEvent.change(screen.getByLabelText('Файл звіту продажів'), {
    target: { files: [new File(['x'], 'Грудень.xlsx')] },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Завантажити' }));
};

describe('SalesUploadsPage', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({ data: [], isError: false });
    api.upload.mockReset();
    api.key.mockReset().mockReturnValue({
      data: { active: false, prefix: null, createdAt: null, lastUsedAt: null },
      isError: false,
    });
    api.createKey.mockReset().mockReturnValue({
      unwrap: () =>
        Promise.resolve({
          key: 'kedr_rep_AbCdEf',
          prefix: 'kedr_rep_AbCd',
          createdAt: '2026-12-16T15:00:00Z',
        }),
    });
  });

  it('reports what the upload stored and links to the unlinked names', async () => {
    api.upload.mockReturnValue({
      unwrap: () =>
        Promise.resolve({
          months: [
            {
              month: '2026-12-01',
              periodFrom: '2026-12-01',
              periodTo: '2026-12-16',
              replaced: true,
              lines: 120,
            },
          ],
          lines: 120,
          buyers: 14,
          products: 80,
          unlinkedProducts: 3,
          unlinkedBuyers: 2,
          skippedRows: 1,
          skippedExamples: ['Вкладка «Грудень»: Рядок 9: не вдалося прочитати кількість «багато».'],
        }),
    });
    renderPage();

    chooseAndUpload();

    expect(
      await screen.findByText('Грудень 2026 (01.12.2026 – 16.12.2026): замінено, рядків 120'),
    ).toBeTruthy();
    expect(screen.getByText(/Усього: рядків 120/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Звʼязати назви' }).getAttribute('href')).toBe(
      '/reports/name-links',
    );
    expect(screen.getByText('Пропущено рядків, які не вдалося прочитати: 1.')).toBeTruthy();
  });

  it('makes a script key and shows it once', async () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Створити ключ' }));

    await waitFor(() =>
      expect((screen.getByLabelText('Ключ') as HTMLInputElement).value).toBe('kedr_rep_AbCdEf'),
    );
  });

  it('shows why the backend refused the file', async () => {
    api.upload.mockReturnValue({
      unwrap: () =>
        Promise.reject({
          code: 'Validation',
          message: 'x',
          fieldErrors: { file: ['Не знайдено рядок «За период с … по …».'] },
        }),
    });
    renderPage();

    chooseAndUpload();

    await waitFor(() =>
      expect(screen.getByText('Не знайдено рядок «За период с … по …».')).toBeTruthy(),
    );
  });
});
