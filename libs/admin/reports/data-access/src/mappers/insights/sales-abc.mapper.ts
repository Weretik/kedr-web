import { salesAbcSchema } from '../../validators/insights/sales-abc.schemas';

import type { SalesAbcQuery } from '../../contracts/insights-pages.contract';
import type { SalesAbc, SalesAbcFilter } from '@admin/reports/model';

export const mapSalesAbc = (value: unknown): SalesAbc => salesAbcSchema.parse(value);

/** An empty search is left out of the address. */
export const toSalesAbcQuery = (filter: SalesAbcFilter): SalesAbcQuery => ({
  from: filter.from,
  to: filter.to,
  subject: filter.subject,
  class: filter.class,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
