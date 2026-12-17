import type { AbcClass } from '../insights/sales-abc';
import type { StockListFilter, StockPage, StockProductRef } from '../stock-data/stock-filter';

/** «Рівно», «Скаче», «Рідко» over 24 months (spec admin/reports/003 R-35). */
export const stabilities = ['even', 'jumps', 'rare'] as const;
export type Stability = (typeof stabilities)[number];

/** A cell of the matrix, `A-even` … `C-rare`. */
export type MatrixCell = `${AbcClass}-${Stability}`;

export interface MatrixCellSummary {
  class: AbcClass;
  stability: Stability;
  count: number;
  /** Share of turnover, 0–100. */
  share: number;
}

export interface MatrixRow extends StockProductRef {
  class: AbcClass;
  stability: Stability;
  turnover: number;
  average: number;
  /** The median month of the same 12 months (owner 2026-12-17: next to the average). */
  median: number;
  /** 24 months, oldest first. */
  sales: number[];
  stock: number;
  /** The product already goes «під замовлення». */
  toOrder: boolean;
}

export interface StockAbc extends StockPage<MatrixRow> {
  from: string;
  to: string;
  cells: MatrixCellSummary[];
}

export interface StockAbcFilter extends StockListFilter {
  class: AbcClass;
  stability: Stability;
}

/** «ABC | Товари: важливість × стабільність». */
export const abcViews = ['abc', 'matrix'] as const;
export type AbcView = (typeof abcViews)[number];
