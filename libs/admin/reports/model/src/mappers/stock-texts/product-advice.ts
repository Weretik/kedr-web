import { slowReason } from './slow-reason';
import { monthYearGenitive } from '../stock-month/stock-month-text';

import type { StockTone } from './slow-reason';
import type { StockProduct } from '../../entities/stock-data/stock-product';

const asSlowRow = (product: StockProduct) => ({
  ...product,
  sales: [],
  incomingWithoutSales: false,
});

/** The problem note of the block «Склад» (spec admin/reports/003 R-34); no note when all is fine. */
export function productNote(
  product: StockProduct,
): { title: string; text: string; tone: StockTone } | null {
  switch (product.status) {
    case 'noSales':
      return {
        title: 'Не продається.',
        text: slowReason(asSlowRow(product), 'noSales'),
        tone: 'bad',
      };
    case 'overYear':
    case 'overbought':
      return {
        title: product.status === 'overYear' ? 'Запас більше року.' : 'Перекупили.',
        text: slowReason(asSlowRow(product), 'overYear'),
        tone: 'warn',
      };
    case 'underbought':
      return {
        title: 'Закінчувався.',
        text: 'На складі був нуль, а товар беруть щомісяця.',
        tone: 'bad',
      };
    default:
      return null;
  }
}

/** «Рекомендація»: until when not to buy, the next batch, or the minimum to keep. */
export function productRecommendation(product: StockProduct): string {
  const parts: string[] = [];
  if (product.buyAfter) parts.push(`Не закуповувати до ${monthYearGenitive(product.buyAfter)}.`);
  if (product.nextBatchMax !== null)
    parts.push(`Наступну партію — не більше ${product.nextBatchMax} шт (3 міс. продажів).`);
  if (product.keepMinimum !== null)
    parts.push(`Тримати на складі не менше ${product.keepMinimum} шт.`);
  if (parts.length) return parts.join(' ');
  return product.status === 'toOrder'
    ? 'Закуповувати під замовлення покупця.'
    : 'Закуповувати як зазвичай.';
}
