import { formatPieces } from '../stock-month/stock-format';

import type { StockChipText } from './slow-reason';
import type { AbcClass } from '../../entities/insights/sales-abc';
import type { MatrixRow, Stability } from '../../entities/stock-analysis/stock-abc';

/** The column heads of the matrix: what «Рівно», «Скаче», «Рідко» mean (spec admin/reports/003 R-35). */
export const stabilityTexts: Record<Stability, { title: string; text: string; short: string }> = {
  even: { title: 'Рівно', text: 'беруть щомісяця приблизно стільки ж', short: 'рівно' },
  jumps: { title: 'Скаче', text: 'беруть щомісяця, але то багато, то мало', short: 'скаче' },
  rare: { title: 'Рідко', text: '8+ місяців з 24 без продажів', short: 'рідко' },
};

/** The row heads: the share of turnover a class stands for. */
export const abcClassShares: Record<AbcClass, string> = {
  A: '80 % обороту',
  B: '15 % обороту',
  C: '5 % обороту',
};

const cellAdvice: Record<`${AbcClass}-${Stability}`, StockChipText> = {
  'A-even': { label: 'тримати завжди', tone: 'good' },
  'A-jumps': { label: 'тримати із запасом', tone: 'warn' },
  'A-rare': { label: 'під замовлення', tone: 'info' },
  'B-even': { label: 'тримати завжди', tone: 'good' },
  'B-jumps': { label: 'закупати під прогноз', tone: 'warn' },
  'B-rare': { label: 'під замовлення', tone: 'info' },
  'C-even': { label: 'малими партіями', tone: 'neutral' },
  'C-jumps': { label: 'малими партіями', tone: 'neutral' },
  'C-rare': { label: 'під замовлення або вивести', tone: 'bad' },
};

/** What to do with the products of a cell. */
export function matrixAdvice(abcClass: AbcClass, stability: Stability): StockChipText {
  return cellAdvice[`${abcClass}-${stability}`];
}

/** What to do with one product: a product already «під замовлення» says so; «тримати завжди» names the minimum. */
export function matrixRowAdvice(
  row: Pick<MatrixRow, 'class' | 'stability' | 'average' | 'toOrder'>,
): StockChipText {
  if (row.toOrder) return { label: 'під замовлення — так і є', tone: 'info' };
  const advice = matrixAdvice(row.class, row.stability);
  if (advice.label !== 'тримати завжди') return advice;
  return { ...advice, label: `тримати завжди: мінімум ${formatPieces(Math.round(row.average))}` };
}
