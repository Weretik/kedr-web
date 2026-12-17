import type {
  StockAbcQuery,
  StockDiscrepanciesQuery,
  StockListQuery,
  StockPageQuery,
  StockPurchasesQuery,
  StockSlowQuery,
} from '../../contracts/stock.contract';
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

export const toSlowQuery = (filter: StockSlowFilter): StockSlowQuery => ({
  ...toStockListQuery(filter),
  mode: filter.mode,
  minMonths: Number(filter.minMonths),
});

export const toPurchasesQuery = (filter: StockPurchasesFilter): StockPurchasesQuery => ({
  ...toStockListQuery(filter),
  kind: filter.kind,
});

/** «Розхід більший» is the backend's `moreOut`, «Продано більше» its `moreSold`. */
export const toDiscrepanciesQuery = (
  filter: StockDiscrepanciesFilter,
): StockDiscrepanciesQuery => ({
  ...toStockListQuery(filter),
  direction: filter.direction === 'more' ? 'moreOut' : 'moreSold',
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
