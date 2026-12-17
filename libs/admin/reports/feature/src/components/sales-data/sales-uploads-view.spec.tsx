import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SalesUploadsView } from './sales-uploads-view';

import type { SalesMonth, SalesUpload } from '@admin/reports/model';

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
      <SalesUploadsView switcher={<button type="button">Продажі</button>} />
    </MemoryRouter>,
  );

const chooseAndUpload = () => {
  fireEvent.change(screen.getByLabelText('Файл звіту продажів'), {
    target: { files: [new File(['x'], 'Грудень.xlsx')] },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Завантажити' }));
};

vi.mock('@mui/x-charts/ChartsContainer', () => ({
  ChartsContainer: (props: { 'aria-label': string }) => (
    <div aria-label={props['aria-label']} role="img" />
  ),
}));

const month = (value: string, namesWithoutCode: number, isWholeMonth = true): SalesMonth => ({
  month: value,
  periodFrom: value,
  periodTo: isWholeMonth ? `${value.slice(0, 8)}31` : `${value.slice(0, 8)}16`,
  isWholeMonth,
  sourceName: 'Sale Kedr.xlsx',
  uploadedAt: '2026-12-17T10:00:00Z',
  lines: 9594,
  buyers: 445,
  quantity: 137_410,
  dollars: 361_496,
  namesWithoutCode,
});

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
    api.months.mockReset().mockReturnValue({ data: [], isError: false, isLoading: false });
    api.upload.mockReset();
    api.uploads.mockReset().mockReturnValue({ data: [], isError: false });
  });

  it('shows the newest file while the background task reads it', async () => {
    api.upload.mockReturnValue({ unwrap: () => Promise.resolve(upload({ status: 'queued' })) });
    renderPage();
    api.uploads.mockReturnValue({ data: [upload({ status: 'queued' })], isError: false });

    chooseAndUpload();

    expect(await screen.findByText(/обробляємо, сторінка оновиться сама/)).toBeTruthy();
    expect(api.uploads).toHaveBeenCalledWith(undefined, { pollingInterval: 15_000, skip: false });
  });

  it('stops asking again once every file is finished', () => {
    renderPage();

    expect(api.uploads).toHaveBeenCalledWith(undefined, { pollingInterval: 15_000, skip: true });
  });

  it('lays out the plate, the cards, turnover, the checks and the months, with ways to the matching', () => {
    api.months.mockReturnValue({
      data: [month('2025-12-01', 4), month('2026-12-01', 0, false)],
      isError: false,
      isLoading: false,
    });
    renderPage();

    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).getByText('2 місяці · гру 2025 – гру 2026')).toBeTruthy();
    const cards = screen.getByRole('group', { name: 'Що завантажено' });
    expect(within(cards).getByText('2 міс')).toBeTruthy();
    expect(within(cards).getByText('по 16 грудня, в аналізі блідий')).toBeTruthy();
    expect(within(cards).getByText('в 1 місяці 2025 — не потраплять у прогноз')).toBeTruthy();
    expect(within(cards).getByText('Оборот за 1 міс')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Оборот по місяцях, $' })).toBeTruthy();
    expect(screen.getAllByText('4 назви без пари')).toHaveLength(2);
    expect(screen.getByText('Грудень 2026 неповний')).toBeTruthy();
    expect(screen.getByText('Дозавантажте після 31 грудня — місяць заміниться.')).toBeTruthy();
    expect(screen.getByText('Що завантажилось по місяцях')).toBeTruthy();
    expect(screen.getByText('Неповний')).toBeTruthy();
    for (const link of screen.getAllByRole('link', { name: 'Зіставити →' }))
      expect(link.getAttribute('href')).toBe('/reports/matching');
  });

  it('says what the newest finished file stored, its months only on «Деталі»', () => {
    api.uploads.mockReturnValue({
      data: [
        upload({
          status: 'done',
          finishedAt: '2026-12-16T18:05:00Z',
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
            unlinkedProducts: 0,
            unlinkedBuyers: 0,
            skippedRows: 0,
            skippedExamples: [],
          },
        }),
      ],
      isError: false,
    });
    renderPage();

    expect(screen.getByText('Є зауваження')).toBeTruthy();
    expect(screen.getByText('16 грудня, 20:05 · 1 вкладка · 120 рядків')).toBeTruthy();
    expect(screen.queryByText(/Грудень 2026 неповний \(по 16\.12\)/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Деталі ▾' }));
    expect(screen.getByText('120 рядків · 14 покупців · 80 товарів')).toBeTruthy();
    expect(screen.getByText(/Грудень 2026 неповний \(по 16\.12\)/)).toBeTruthy();
  });

  it('shows why the background task refused the newest file', () => {
    api.uploads.mockReturnValue({
      data: [upload({ status: 'failed', error: 'Не знайдено рядок «За период с … по …».' })],
      isError: false,
    });
    renderPage();

    expect(screen.getByText('Не завантажено')).toBeTruthy();
    expect(screen.getByText('Грудень.xlsx')).toBeTruthy();
    expect(screen.getByText('Не знайдено рядок «За период с … по …».')).toBeTruthy();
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
