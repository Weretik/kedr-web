import { seasonalitySchema } from '../../validators/insights/seasonality.schemas';

import type { SeasonalityQuery } from '../../contracts/insights-pages.contract';
import type { Seasonality, SeasonalityFilter } from '@admin/reports/model';

export const mapSeasonality = (value: unknown): Seasonality => seasonalitySchema.parse(value);

export const toSeasonalityQuery = (filter: SeasonalityFilter): SeasonalityQuery => ({
  onlySeasonal: filter.onlySeasonal,
  search: filter.search.trim() || undefined,
  page: filter.page,
  pageSize: filter.pageSize,
});
