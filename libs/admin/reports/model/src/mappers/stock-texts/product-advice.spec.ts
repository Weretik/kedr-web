import { describe, expect, it } from 'vitest';

import { productNote, productRecommendation } from './product-advice';

import type { StockProduct } from '../../entities/stock-data/stock-product';

const product = (patch: Partial<StockProduct> = {}): StockProduct => ({
  code: '8311',
  name: 'KEDR циліндр',
  group: null,
  month: '2026-11-01',
  stock: 167,
  dollars: 806,
  average: 13.2,
  median: 13.2,
  coverMonths: 12.8,
  status: 'overYear',
  lastSale: '2026-11-01',
  monthsWithoutSales: 0,
  lastBatch: { month: '2026-10-01', quantity: 170 },
  buyAfter: '2027-11-01',
  nextBatchMax: 39,
  keepMinimum: null,
  months: [],
  buyers: [],
  ...patch,
});

describe('productNote', () => {
  it('names the problem with its reason, nothing when all is fine', () => {
    expect(productNote(product())).toEqual({
      title: 'Запас більше року.',
      text: 'Партія 170 шт у жовтні при продажах 13,2/міс — вистачить на 12,8 міс.',
      tone: 'warn',
    });
    expect(productNote(product({ status: 'noSales', lastSale: null }))?.tone).toBe('bad');
    expect(productNote(product({ status: 'underbought' }))?.title).toBe('Закінчувався.');
    expect(productNote(product({ status: 'ok' }))).toBeNull();
  });
});

describe('productRecommendation', () => {
  it('says until when not to buy and the next batch', () => {
    expect(productRecommendation(product())).toBe(
      'Не закуповувати до листопада 2027. Наступну партію — не більше 39 шт (3 міс. продажів).',
    );
    expect(
      productRecommendation(product({ buyAfter: null, nextBatchMax: null, keepMinimum: 52 })),
    ).toBe('Тримати на складі не менше 52 шт.');
    expect(
      productRecommendation(
        product({ status: 'toOrder', buyAfter: null, nextBatchMax: null, keepMinimum: null }),
      ),
    ).toBe('Закуповувати під замовлення покупця.');
    expect(
      productRecommendation(product({ status: 'ok', buyAfter: null, nextBatchMax: null })),
    ).toBe('Закуповувати як зазвичай.');
  });
});
