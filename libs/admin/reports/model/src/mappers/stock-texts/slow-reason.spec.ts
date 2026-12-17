import { describe, expect, it } from 'vitest';

import { slowActions, slowReason } from './slow-reason';

import type { SlowRow } from '../../entities/stock-analysis/stock-slow';

const row = (patch: Partial<SlowRow> = {}): SlowRow => ({
  code: '7319',
  name: 'GWK циліндр',
  group: 'KEDR Циліндри серії GWK',
  stock: 35,
  dollars: 1461,
  lastSale: '2025-12-01',
  monthsWithoutSales: 11,
  average: 0,
  median: 0,
  sales: [],
  lastBatch: { month: '2026-11-01', quantity: 20 },
  incomingWithoutSales: true,
  coverMonths: null,
  ...patch,
});

describe('slowReason', () => {
  it('says the last sale and the batch that came without sales', () => {
    expect(slowReason(row(), 'noSales')).toBe(
      'Останній продаж — гру 2025. Прихід 20 шт у листопаді, а продажів за рік не було.',
    );
  });

  it('says the batch came while it sold slowly, or that no batch came', () => {
    const batch = { month: '2026-02-01', quantity: 60 };
    expect(slowReason(row({ lastBatch: batch, incomingWithoutSales: false }), 'noSales')).toContain(
      'Прихід 60 шт у лютому.',
    );
    expect(slowReason(row({ lastBatch: null, lastSale: null }), 'noSales')).toBe(
      'Не продавався за 2 роки. Приходів не було — лишок старої партії.',
    );
  });

  it('says how long a batch lasts for a stock over a year', () => {
    const batch = { month: '2026-10-01', quantity: 170 };
    expect(
      slowReason(
        row({ lastBatch: batch, average: 13.2, median: 13.2, coverMonths: 12.9 }),
        'overYear',
      ),
    ).toBe('Партія 170 шт у жовтні при продажах 13,2/міс — вистачить на 12,9 міс.');
    expect(slowReason(row({ lastBatch: null }), 'overYear')).toBe(
      'Приходів не було — давній запас.',
    );
  });
});

describe('slowActions', () => {
  it('sells off after a year, stops buying after half a year', () => {
    expect(slowActions(row({ monthsWithoutSales: 12 }), 'noSales')).toEqual([
      { label: 'розпродаж', tone: 'bad' },
    ]);
    expect(slowActions(row({ monthsWithoutSales: 7 }), 'noSales').map((a) => a.label)).toEqual([
      'не закуповувати',
      'запропонувати покупцям',
    ]);
    expect(slowActions(row({ monthsWithoutSales: 3 }), 'noSales')).toEqual([
      { label: 'запропонувати покупцям, які брали', tone: 'neutral' },
    ]);
    expect(slowActions(row(), 'overYear')).toEqual([{ label: 'менші партії', tone: 'warn' }]);
  });
});
