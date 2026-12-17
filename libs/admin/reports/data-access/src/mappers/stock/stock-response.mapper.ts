import {
  stockSummarySchema,
  stockTurnoverSchema,
} from '../../validators/stock/stock-analysis.schemas';
import {
  stockCodeLinksSchema,
  stockCodesWithoutProductSchema,
  stockDiscrepanciesSchema,
} from '../../validators/stock/stock-checks.schemas';
import { groupsSchema } from '../../validators/stock/stock-common.schemas';
import {
  stockMonthListSchema,
  stockUploadListSchema,
  stockUploadSchema,
} from '../../validators/stock/stock-data.schemas';
import {
  stockAbcSchema,
  stockForecastSchema,
  stockPurchasesSchema,
  stockSlowSchema,
} from '../../validators/stock/stock-lists.schemas';
import { stockProductSchema } from '../../validators/stock/stock-product.schemas';

import type {
  StockAbc,
  StockCodeLinks,
  StockCodesWithoutProduct,
  StockDiscrepancies,
  StockForecast,
  StockMonth,
  StockProduct,
  StockPurchases,
  StockSlow,
  StockSummary,
  StockTurnover,
  StockUpload,
} from '@admin/reports/model';

/** The validated answers of the stock operations (KedrStore reports/003); extra fields are dropped. */
export const mapStockMonths = (value: unknown): StockMonth[] => stockMonthListSchema.parse(value);
export const mapStockUploads = (value: unknown): StockUpload[] =>
  stockUploadListSchema.parse(value);
export const mapStockUpload = (value: unknown): StockUpload => stockUploadSchema.parse(value);
export const mapStockGroups = (value: unknown): string[] => groupsSchema.parse(value);
export const mapStockSummary = (value: unknown): StockSummary => stockSummarySchema.parse(value);
export const mapStockTurnover = (value: unknown): StockTurnover => stockTurnoverSchema.parse(value);
export const mapStockSlow = (value: unknown): StockSlow => stockSlowSchema.parse(value);
export const mapStockPurchases = (value: unknown): StockPurchases =>
  stockPurchasesSchema.parse(value);
export const mapStockForecast = (value: unknown): StockForecast => stockForecastSchema.parse(value);
export const mapStockAbc = (value: unknown): StockAbc => stockAbcSchema.parse(value);
export const mapStockDiscrepancies = (value: unknown): StockDiscrepancies =>
  stockDiscrepanciesSchema.parse(value);
export const mapStockCodeLinks = (value: unknown): StockCodeLinks =>
  stockCodeLinksSchema.parse(value);
export const mapCodesWithoutProduct = (value: unknown): StockCodesWithoutProduct =>
  stockCodesWithoutProductSchema.parse(value);
export const mapStockProduct = (value: unknown): StockProduct => stockProductSchema.parse(value);
