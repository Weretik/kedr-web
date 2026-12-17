import { groupsSchema } from '../../validators/stock/stock-common.schemas';
import {
  stockMonthListSchema,
  stockUploadListSchema,
  stockUploadSchema,
} from '../../validators/stock/stock-data.schemas';
import { stockProductSchema } from '../../validators/stock/stock-product.schemas';

import type { StockMonth, StockProduct, StockStatus, StockUpload } from '@admin/reports/model';
import type { z } from 'zod';

type MonthDto = z.infer<typeof stockMonthListSchema>[number];
type ProductDto = z.infer<typeof stockProductSchema>;

const toMonth = ({ in: incoming, out, end, negativeExamples, ...month }: MonthDto): StockMonth => ({
  ...month,
  incoming,
  outgoing: out,
  endStock: end,
  negativeExamples: negativeExamples.map((row) => ({
    code: row.code,
    name: row.name,
    incoming: row.in,
    outgoing: row.out,
  })),
});

/** The validated answers of the movement data (KedrStore reports/003); extra fields are dropped. */
export const mapStockMonths = (value: unknown): StockMonth[] =>
  stockMonthListSchema.parse(value).map(toMonth);
export const mapStockUploads = (value: unknown): StockUpload[] =>
  stockUploadListSchema.parse(value);
export const mapStockUpload = (value: unknown): StockUpload => stockUploadSchema.parse(value);
export const mapStockGroups = (value: unknown): string[] =>
  groupsSchema.parse(value).map((item) => item.group);

const statuses: Record<ProductDto['status'], StockStatus> = {
  toOrder: 'toOrder',
  slow: 'noSales',
  overYear: 'overYear',
  overbought: 'overbought',
  underbought: 'underbought',
  normal: 'ok',
};

const toProduct = (dto: ProductDto): StockProduct => {
  const advice = dto.recommendation;
  const doNotBuy = advice.kind === 'doNotBuy';
  return {
    code: dto.code,
    name: dto.name,
    group: dto.group,
    month: dto.month,
    stock: dto.stock,
    dollars: dto.dollars,
    average: dto.averagePerMonth,
    median: dto.medianPerMonth,
    coverMonths: dto.monthsOfCover,
    status: statuses[dto.status],
    lastSale: dto.lastSaleMonth,
    monthsWithoutSales: dto.monthsWithoutSales,
    lastBatch:
      dto.lastIncomingMonth === null
        ? null
        : { month: dto.lastIncomingMonth, quantity: dto.lastIncomingQuantity ?? 0 },
    buyAfter: doNotBuy ? advice.until : null,
    nextBatchMax: doNotBuy ? advice.quantity : null,
    keepMinimum: advice.kind === 'keepMinimum' ? advice.quantity : null,
    months: dto.months.map((month) => ({
      month: month.month,
      sold: month.sold,
      incoming: month.in ?? 0,
      outgoing: month.out ?? 0,
      endStock: month.end,
    })),
    buyers: dto.buyers,
  };
};

/** The block «Склад»: the backend's status and recommendation in the page's words (S-21). */
export const mapStockProduct = (value: unknown): StockProduct =>
  toProduct(stockProductSchema.parse(value));
