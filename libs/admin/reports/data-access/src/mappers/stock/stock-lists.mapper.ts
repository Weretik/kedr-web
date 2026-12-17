import { toAmount } from './stock-checks.mapper';
import {
  stockAbcSchema,
  stockPurchasesSchema,
  stockSlowSchema,
} from '../../validators/stock/stock-lists.schemas';

import type { PurchaseKind, StockAbc, StockPurchases, StockSlow } from '@admin/reports/model';

const pageOf = (dto: { page: number; pageSize: number; total: number }) => ({
  page: dto.page,
  pageSize: dto.pageSize,
  total: dto.total,
});

/** «Залежі» (KedrStore reports/003 S-12). */
export const mapStockSlow = (value: unknown): StockSlow => {
  const dto = stockSlowSchema.parse(value);
  return {
    month: dto.month,
    noSales3: toAmount(dto.cards.noSales3),
    noSales6: toAmount(dto.cards.noSales6),
    noSales12: toAmount(dto.cards.noSales12),
    overYear: toAmount(dto.cards.overYear),
    trend: dto.trend,
    usualDollars: dto.usualDollars,
    items: dto.rows.map((row) => ({
      code: row.code,
      name: row.name,
      group: row.group,
      stock: row.stock,
      dollars: row.dollars,
      lastSale: row.lastSaleMonth,
      monthsWithoutSales: row.monthsWithoutSales,
      average: row.averagePerMonth,
      median: row.medianPerMonth,
      sales: row.sold,
      lastBatch:
        row.lastIncomingMonth === null
          ? null
          : { month: row.lastIncomingMonth, quantity: row.lastIncomingQuantity ?? 0 },
      incomingWithoutSales: row.incomingWithoutSales,
      coverMonths: row.monthsOfCover,
    })),
    ...pageOf(dto),
  };
};

/** «Закупки» (S-11, S-13, S-14): the list of the asked kind. */
export const mapStockPurchases =
  (kind: PurchaseKind) =>
  (value: unknown): StockPurchases => {
    const dto = stockPurchasesSchema.parse(value);
    const base = {
      month: dto.month,
      from: dto.windowMonths[0] ?? dto.month,
      windowMonths: dto.windowMonths,
      over: toAmount(dto.cards.over),
      under: toAmount(dto.cards.under),
      toOrder: toAmount(dto.cards.toOrder),
      ...pageOf(dto),
    };
    if (kind === 'over')
      return {
        ...base,
        kind,
        items: dto.over.map(({ incomingMonth, end, monthsOfCover, extra, ...row }) => ({
          ...row,
          month: incomingMonth,
          endStock: end,
          coverMonths: monthsOfCover,
          extraQuantity: extra,
        })),
      };
    if (kind === 'under')
      return {
        ...base,
        kind,
        items: dto.under.map(({ ends, lost, ...row }) => ({
          ...row,
          endStocks: ends,
          lostQuantity: lost,
        })),
      };
    return {
      ...base,
      kind,
      items: dto.toOrder.map(({ out, outTotal, ...row }) => ({
        ...row,
        outgoing: out.map((value) => value ?? 0),
        outgoingTotal: outTotal,
      })),
    };
  };

/** «Товари: важливість × стабільність» (S-19): classes by the 12 months up to the chosen one. */
export const mapStockAbc = (value: unknown): StockAbc => {
  const dto = stockAbcSchema.parse(value);
  const months = dto.seriesMonths;
  return {
    from: months[Math.max(0, months.length - 12)] ?? dto.month,
    to: dto.month,
    cells: dto.matrix,
    items: dto.rows.map(({ dollars, averagePerMonth, medianPerMonth, sold, ...row }) => ({
      ...row,
      turnover: dollars,
      average: averagePerMonth,
      median: medianPerMonth,
      sales: sold,
    })),
    ...pageOf(dto),
  };
};
