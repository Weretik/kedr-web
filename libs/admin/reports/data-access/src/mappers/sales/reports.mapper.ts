import { salesOverviewSchema } from '../../validators/sales/overview.schemas';
import {
  deviationItemSchema,
  linkCandidateListSchema,
  nameLinksPageSchema,
  salesBuyerListSchema,
  salesByMonthSchema,
  salesDeviationsSchema,
  salesMonthListSchema,
} from '../../validators/sales/reports.schemas';

import type { NameLinksQuery, SalesByMonthQuery } from '../../contracts/reports.contract';
import type {
  DeviationItem,
  LinkCandidate,
  NameLinksFilter,
  NameLinksPage,
  SalesBuyer,
  SalesByMonth,
  SalesByMonthFilter,
  SalesDeviations,
  SalesMonth,
  SalesOverview,
} from '@admin/reports/model';

export const mapSalesMonths = (value: unknown): SalesMonth[] => salesMonthListSchema.parse(value);

export const mapSalesByMonth = (value: unknown): SalesByMonth => salesByMonthSchema.parse(value);

export const mapSalesBuyers = (value: unknown): SalesBuyer[] => salesBuyerListSchema.parse(value);

export const mapSalesDeviations = (value: unknown): SalesDeviations =>
  salesDeviationsSchema.parse(value);

export const mapDeviationItem = (value: unknown): DeviationItem => deviationItemSchema.parse(value);

export const mapSalesOverview = (value: unknown): SalesOverview => salesOverviewSchema.parse(value);

export const mapNameLinksPage = (value: unknown): NameLinksPage => nameLinksPageSchema.parse(value);

export const mapLinkCandidates = (value: unknown): LinkCandidate[] =>
  linkCandidateListSchema.parse(value);

/** Empty filters are left out of the address. */
export const toSalesByMonthQuery = (filter: SalesByMonthFilter): SalesByMonthQuery => ({
  product: filter.product.trim() || undefined,
  buyer: filter.buyerKey || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});

export const toNameLinksQuery = (filter: NameLinksFilter): NameLinksQuery => ({
  kind: filter.kind,
  onlyUnlinked: filter.onlyUnlinked,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
