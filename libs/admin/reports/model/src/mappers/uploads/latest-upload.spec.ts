import { describe, expect, it } from 'vitest';

import { latestSalesUpload, latestStockUpload } from './latest-upload';

import type { SalesUpload } from '../../entities/sales/sales-upload';
import type { StockUpload } from '../../entities/stock-data/stock-month';

const sales = (patch: Partial<SalesUpload>): SalesUpload => ({
  id: 'u1',
  fileName: 'Sale Kedr 2025.xlsx',
  size: 1024,
  status: 'done',
  receivedAt: '2026-12-17T19:35:00Z',
  finishedAt: '2026-12-17T19:40:00Z',
  error: null,
  result: null,
  ...patch,
});

const salesResult = {
  months: [
    {
      month: '2025-02-01',
      periodFrom: '2025-02-01',
      periodTo: '2025-02-28',
      replaced: true,
      lines: 8493,
    },
    {
      month: '2025-01-01',
      periodFrom: '2025-01-01',
      periodTo: '2025-01-31',
      replaced: true,
      lines: 10_106,
    },
  ],
  lines: 18_599,
  buyers: 657,
  products: 1113,
  unlinkedProducts: 0,
  unlinkedBuyers: 0,
  skippedRows: 0,
  skippedExamples: [],
};

describe('latestSalesUpload', () => {
  it('shows a stored file in one line and its months, oldest first, behind «Деталі»', () => {
    expect(latestSalesUpload(sales({ result: salesResult }))).toEqual({
      status: 'done',
      fileName: 'Sale Kedr 2025.xlsx',
      line: '17 грудня, 21:40 · 2 вкладки · 18\u00a0599 рядків',
      details: [
        { label: 'Січень 2025', value: '10\u00a0106 рядків' },
        { label: 'Лютий 2025', value: '8\u00a0493 рядки' },
      ],
      total: '18\u00a0599 рядків · 657 покупців · 1\u00a0113 товарів',
      remarks: [],
      link: null,
    });
  });

  it('marks remarks and links the names not linked to the directory', () => {
    const view = latestSalesUpload(
      sales({ result: { ...salesResult, unlinkedProducts: 3, unlinkedBuyers: 0 } }),
    );
    expect(view?.status).toBe('remarks');
    expect(view?.remarks).toEqual(['Не звʼязано з довідником: товарів 3, покупців 0.']);
    expect(view?.link).toEqual({ to: 'nameLinks', label: 'Звʼязати назви' });
  });

  it('says a file waits or why it was refused', () => {
    expect(latestSalesUpload(sales({ status: 'processing', finishedAt: null }))).toMatchObject({
      status: 'pending',
      line: 'обробляємо, сторінка оновиться сама',
      details: [],
      total: null,
    });
    expect(
      latestSalesUpload(sales({ status: 'failed', error: 'Не знайдено рядок «За период».' })),
    ).toMatchObject({ status: 'failed', line: 'Не знайдено рядок «За период».' });
    expect(latestSalesUpload(null)).toBeNull();
  });
});

describe('latestStockUpload', () => {
  it('shows a stored movement file with its months and remarks', () => {
    const upload: StockUpload = {
      id: 's1',
      fileName: 'Рух товарів 2026.xlsx',
      size: 1024,
      status: 'done',
      receivedAt: '2026-12-17T16:00:00Z',
      finishedAt: '2026-12-17T16:05:00Z',
      error: null,
      result: {
        months: [{ month: '2026-12-01', isPartial: true, replaced: false, rows: 1140 }],
        rows: 1140,
        codes: 1171,
        newCodes: 0,
        negativeRows: 14,
        skippedRows: 0,
        skippedExamples: [],
      },
    };

    expect(latestStockUpload(upload)).toEqual({
      status: 'remarks',
      fileName: 'Рух товарів 2026.xlsx',
      line: '17 грудня, 18:05 · 1 вкладка · 1\u00a0140 рядків',
      details: [{ label: 'Грудень 2026', value: '1\u00a0140 рядків' }],
      total: '1\u00a0140 рядків · 1\u00a0171 код',
      remarks: [
        'Останній місяць неповний — його показуємо блідим.',
        'Рядків з від’ємним приходом або розходом: 14.',
      ],
      link: null,
    });
  });
});
