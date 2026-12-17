import type {
  DiscrepanciesQuery,
  PurchasesQuery,
  SlowQuery,
  StockAbcQuery,
  StockListQuery,
  StockPageQuery,
} from '../../contracts/stock-paths.contract';
import type {
  StockAbcFilter,
  StockDiscrepanciesFilter,
  StockListFilter,
  StockMatchingFilter,
  StockPurchasesFilter,
  StockSlowFilter,
} from '@admin/reports/model';

/** «Усі групи» and an empty search are left out of the address. */
export const toStockListQuery = (filter: StockListFilter): StockListQuery => ({
  month: filter.month,
  group: filter.group || undefined,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});

export const toSlowQuery = (filter: StockSlowFilter): SlowQuery => ({
  ...toStockListQuery(filter),
  mode: filter.mode,
  minMonths: Number(filter.minMonths) as SlowQuery['minMonths'],
});

export const toPurchasesQuery = (filter: StockPurchasesFilter): PurchasesQuery => ({
  ...toStockListQuery(filter),
  kind: filter.kind,
});

export const toDiscrepanciesQuery = (filter: StockDiscrepanciesFilter): DiscrepanciesQuery => ({
  ...toStockListQuery(filter),
  direction: filter.direction,
});

export const toStockAbcQuery = (filter: StockAbcFilter): StockAbcQuery => ({
  ...toStockListQuery(filter),
  class: filter.class,
  stability: filter.stability,
});

export const toStockPageQuery = (filter: StockMatchingFilter): StockPageQuery => ({
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
