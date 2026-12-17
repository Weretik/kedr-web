import {
  stockCodeLinksSchema,
  stockCodesWithoutProductSchema,
  stockDiscrepanciesSchema,
} from '../../validators/stock/stock-checks.schemas';

import type {
  DiscrepancyMonth,
  StockAmount,
  StockCodeLinks,
  StockCodesWithoutProduct,
  StockDiscrepancies,
} from '@admin/reports/model';

/** The card fields `pieces` as the page's `quantity`. */
export const toAmount = (card: {
  count: number;
  pieces: number;
  dollars: number;
}): StockAmount => ({
  count: card.count,
  quantity: card.pieces,
  dollars: card.dollars,
});

/** The months whose difference is not zero, from the list that follows the window months. */
const disagreeing = (months: readonly string[], differences: readonly (number | null)[]) =>
  months.flatMap<DiscrepancyMonth>((month, index) => {
    const difference = differences[index];
    return difference ? [{ month, difference }] : [];
  });

/** «Розбіжності» over the window of 12 months up to the chosen one (KedrStore reports/003 S-15). */
export const mapStockDiscrepancies = (value: unknown): StockDiscrepancies => {
  const dto = stockDiscrepanciesSchema.parse(value);
  return {
    from: dto.windowMonths[0] ?? dto.month,
    to: dto.month,
    more: toAmount(dto.cards.moreOut),
    less: toAmount(dto.cards.moreSold),
    peak: dto.cards.worstMonth,
    byMonth: dto.byMonth,
    items: dto.rows.map(({ differences, out, ...row }) => ({
      ...row,
      outgoing: out,
      months: disagreeing(dto.windowMonths, differences),
    })),
    page: dto.page,
    pageSize: dto.pageSize,
    total: dto.total,
  };
};

/** «Продажі без пари» (S-8): the score 0–100 as a similarity 0–1. */
export const mapStockCodeLinks = (value: unknown): StockCodeLinks => {
  const dto = stockCodeLinksSchema.parse(value);
  return {
    unmatched: dto.summary.withoutPair,
    similar: dto.summary.strongSuggestions,
    linked: dto.summary.resolved,
    items: dto.rows.map((row) => ({
      ...row,
      suggestions: row.suggestions.map((item) => ({
        code: item.code,
        name: item.name,
        similarity: item.score / 100,
      })),
    })),
    page: dto.page,
    pageSize: dto.pageSize,
    total: dto.total,
  };
};

/** «Коди без товару» (S-10). */
export const mapCodesWithoutProduct = (value: unknown): StockCodesWithoutProduct => {
  const dto = stockCodesWithoutProductSchema.parse(value);
  return {
    items: dto.rows.map(({ stockNow, ...row }) => ({ ...row, stock: stockNow })),
    page: dto.page,
    pageSize: dto.pageSize,
    total: dto.total,
  };
};
