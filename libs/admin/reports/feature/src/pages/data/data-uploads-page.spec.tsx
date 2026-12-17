import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DataUploadsPage } from './data-uploads-page';
import { answer, stockMonths } from '../../testing/stock-fixtures';

const api = vi.hoisted(() => ({
  salesMonths: vi.fn(),
  salesUploads: vi.fn(),
  stockMonths: vi.fn(),
  stockUploads: vi.fn(),
  upload: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetSalesMonthsQuery: api.salesMonths,
  useGetSalesUploadsQuery: api.salesUploads,
  useUploadSalesFileMutation: () => [vi.fn(), { isLoading: false }],
  useGetStockMonthsQuery: api.stockMonths,
  useGetStockUploadsQuery: api.stockUploads,
  useUploadStockFileMutation: () => [api.upload, { isLoading: false }],
}));
vi.mock('@admin/shared/access', () => ({
  CanEdit: ({ children }: { children: unknown }) => children,
}));
vi.mock('@mui/x-charts/ChartsContainer', () => ({ ChartsContainer: () => null }));

const show = (address = '/reports/uploads') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <DataUploadsPage />
    </MemoryRouter>,
  );

describe('DataUploadsPage', () => {
  beforeEach(() => {
    api.salesMonths.mockReset().mockReturnValue(answer([]));
    api.salesUploads.mockReset().mockReturnValue(answer([]));
    api.stockMonths.mockReset().mockReturnValue(answer(stockMonths));
    api.stockUploads.mockReset().mockReturnValue(answer([]));
    api.upload.mockReset().mockReturnValue({ unwrap: () => Promise.resolve({}) });
  });

  it('opens the sales side by default (SC-23)', () => {
    show();
    expect(screen.getByText('Завантажити продажі')).toBeTruthy();
  });

  it('keeps «Продажі | Рух товарів» first in the one panel under the title (owner 2026-12-17)', () => {
    show();
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    const toggle = within(panel).getByRole('group', { name: 'Які дані' });
    expect(within(toggle).getByRole('button', { name: 'Продажі' })).toBeTruthy();
    expect(panel.firstElementChild).toBe(toggle);
    expect(
      screen.getByRole('heading', { name: 'Завантаження даних' }).parentElement?.contains(toggle),
    ).toBe(false);
  });

  it('shows the movement months and sends a movement file (SC-23)', async () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Рух товарів' }));
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).getByRole('button', { name: 'Рух товарів' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Завантажити рух товарів' })).toBeTruthy();
    expect(screen.getByText('Від’ємні рядки')).toBeTruthy();
    expect(screen.getByText('Прихід і розхід по місяцях, шт')).toBeTruthy();
    expect(screen.getByText('Що завантажилось по місяцях')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Файл руху товарів'), {
      target: { files: [new File(['x'], 'Рух.xlsx')] },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Завантажити' }));
    await waitFor(() => expect(api.upload).toHaveBeenCalledTimes(1));
  });
});
