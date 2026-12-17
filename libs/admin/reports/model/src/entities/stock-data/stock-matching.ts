import type { StockPage, StockProductRef } from './stock-filter';

/** A movement product that looks like a sales name; similarity from 0 to 1. */
export interface CodeSuggestion {
  code: string;
  name: string;
  similarity: number;
}

/** A sales name without a 1C code («Продажі без пари», spec admin/reports/003 R-37). */
export interface CodeLinkRow {
  name: string;
  months: number;
  lastMonth: string | null;
  quantity: number;
  dollars: number;
  suggestions: CodeSuggestion[];
}

export interface StockCodeLinks extends StockPage<CodeLinkRow> {
  /** Names without a code, names with a 90 %+ suggestion, names already linked. */
  unmatched: number;
  similar: number;
  linked: number;
}

/** The manual link of a sales name; `code: null` removes it. */
export interface CodeLinkInput {
  name: string;
  code: string | null;
}

/** «Не товар»: the sales name stops looking for a code (delivery, services and the like). */
export interface NotProductInput {
  name: string;
}

/** «Не потрібен»: the movement code leaves «Коди без товару» (stands, catalogs). */
export interface HideStockCodeInput {
  code: string;
}

/** A movement code that «Каталог → Товари» does not know. */
export interface CodeWithoutProduct extends StockProductRef {
  firstMonth: string;
  stock: number;
}

export type StockCodesWithoutProduct = StockPage<CodeWithoutProduct>;

/** The search and the page of a «Зіставлення» list. */
export interface StockMatchingFilter {
  search: string;
  page: number;
  pageSize: number;
}

/** «Продажі без пари | Коди без товару». */
export const matchingLists = ['names', 'codes'] as const;
export type MatchingList = (typeof matchingLists)[number];
