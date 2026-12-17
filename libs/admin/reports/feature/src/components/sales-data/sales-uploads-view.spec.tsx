import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesUploadsView } from './sales-uploads-view';

import type { SalesUpload } from '@admin/reports/model';

const api = vi.hoisted(() => ({
  upload: vi.fn(),
  uploads: vi.fn(),
  months: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.months,
  useGetSalesUploadsQuery: api.uploads,
  useUploadSalesFileMutation: () => [api.upload, { isLoading: false }],
}));

const renderPage = () =>
  render(
    <MemoryRouter>
      <SalesUploadsView />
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
  status: 'queued',
  receivedAt: '2026-12-16T18:00:00Z',
  finishedAt: null,
  error: null,
  result: null,
  ...patch,
});

describe('SalesUploadsView', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({ data: [], isError: false });
    api.upload.mockReset();
    api.uploads.mockReset().mockReturnValue({ data: [], isError: false });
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
