import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesUploadsPage } from './sales-uploads-page';

import type { SalesUpload } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  upload: vi.fn(),
  uploads: vi.fn(),
  months: vi.fn(),
  key: vi.fn(),
  createKey: vi.fn(),
  revokeKey: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesUploadsQuery: api.uploads,
  useUploadSalesFileMutation: () => [api.upload, { isLoading: false }],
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

const upload = (patch: Partial<SalesUpload>): SalesUpload => ({
  id: 'u1',
  fileName: 'Грудень.xlsx',
  size: 1024,
  source: 'admin',
  status: 'queued',
  receivedAt: '2026-12-16T18:00:00Z',
  finishedAt: null,
  error: null,
  result: null,
  ...patch,
});

describe('SalesUploadsPage', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({ data: [], isError: false });
    api.upload.mockReset();
    api.uploads.mockReset().mockReturnValue({ data: [], isError: false });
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

  it('says the file is accepted while the background task reads it', async () => {
    api.upload.mockReturnValue({ unwrap: () => Promise.resolve(upload({ status: 'queued' })) });
    renderPage();
    api.uploads.mockReturnValue({ data: [upload({ status: 'queued' })], isError: false });

    chooseAndUpload();

    expect(await screen.findByText(/Файл прийнято/)).toBeTruthy();
    expect(screen.getByText('У черзі')).toBeTruthy();
    expect(api.uploads).toHaveBeenCalledWith(undefined, { pollingInterval: 15_000, skip: false });
  });

  it('stops asking again once every file is finished', () => {
    renderPage();

    expect(api.uploads).toHaveBeenCalledWith(undefined, { pollingInterval: 15_000, skip: true });
  });

  it('reports what the newest finished file stored and links to the unlinked names', () => {
    api.uploads.mockReturnValue({
      data: [
        upload({
          status: 'done',
          result: {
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
            skippedExamples: [
              'Вкладка «Грудень»: Рядок 9: не вдалося прочитати кількість «багато».',
            ],
          },
        }),
      ],
      isError: false,
    });
    renderPage();

    expect(
      screen.getByText('Грудень 2026 (01.12.2026 – 16.12.2026): замінено, рядків 120'),
    ).toBeTruthy();
    expect(screen.getByText(/Усього: рядків 120/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Звʼязати назви' }).getAttribute('href')).toBe(
      '/reports/name-links',
    );
    expect(screen.getByText('Пропущено рядків, які не вдалося прочитати: 1.')).toBeTruthy();
  });

  it('shows why the background task refused the newest file', () => {
    api.uploads.mockReturnValue({
      data: [upload({ status: 'failed', error: 'Не знайдено рядок «За период с … по …».' })],
      isError: false,
    });
    renderPage();

    expect(
      screen.getByText('Файл «Грудень.xlsx» не збережено: Не знайдено рядок «За период с … по …».'),
    ).toBeTruthy();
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
