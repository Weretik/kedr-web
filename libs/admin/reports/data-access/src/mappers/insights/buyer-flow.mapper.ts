import { buyerFlowSchema } from '../../validators/insights/buyer-flow.schemas';

import type { BuyerFlowQuery } from '../../contracts/insights.contract';
import type { BuyerFlow, BuyerFlowFilter } from '@admin/reports/model';

export const mapBuyerFlow = (value: unknown): BuyerFlow => buyerFlowSchema.parse(value);

/** An empty search is left out of the address. */
export const toBuyerFlowQuery = (filter: BuyerFlowFilter): BuyerFlowQuery => ({
  from: filter.from,
  to: filter.to,
  lostAfter: filter.lostAfter,
  group: filter.group,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
