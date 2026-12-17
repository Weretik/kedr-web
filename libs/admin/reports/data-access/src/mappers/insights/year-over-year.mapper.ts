import { yearOverYearSchema } from '../../validators/insights/year-over-year.schemas';

import type { YearOverYearQuery } from '../../contracts/insights.contract';
import type { YearOverYear, YearOverYearFilter } from '@admin/reports/model';

export const mapYearOverYear = (value: unknown): YearOverYear => yearOverYearSchema.parse(value);

/** An empty search is left out of the address. */
export const toYearOverYearQuery = (filter: YearOverYearFilter): YearOverYearQuery => ({
  from: filter.from,
  to: filter.to,
  subject: filter.subject,
  group: filter.group,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
