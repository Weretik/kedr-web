import type { StockListFilter, StockPage, StockProductRef } from '../stock-data/stock-filter';

export interface ForecastRow extends StockProductRef {
  stock: number;
  /** Sold per month over the last 12 whole months. */
  average: number;
  /** The median month of the same 12 months (owner 2026-12-17: next to the average). */
  median: number;
  /** Sold in the same month last year; null without it. */
  sameMonthLastYear: number | null;
  /** Forecast for the buy month and the two after it. */
  forecast: number[];
  /** Days the stock lasts; null without sales. */
  daysOfStock: number | null;
  buy: number;
  dollars: number;
}

/** «Що закупити» for the month after the chosen one (spec admin/reports/003 R-31). */
export interface StockForecast extends StockPage<ForecastRow> {
  /** The month to buy for. */
  month: string;
  /** The months the averages and season come from. */
  basedFrom: string;
  basedTo: string;
  buy: { count: number; quantity: number; dollars: number };
  /** The buy month against the average month: 0.97 = −3 %. */
  seasonIndex: number;
  /** The next two months' index, for the card note. */
  nextIndexes: number[];
  skipped: { toOrder: number; slow: number };
  /** 12 indexes, January first. */
  season: number[];
  /** Turnover per month of the last two years, oldest first. */
  sales: { month: string; dollars: number; isPartial: boolean }[];
}

export type StockForecastFilter = StockListFilter;
