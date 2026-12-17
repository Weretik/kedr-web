import { useGetSeasonalityQuery } from '@admin/reports/data-access';

import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';

export type SeasonView = 'seasonal' | 'all';
const views: readonly SeasonView[] = ['seasonal', 'all'];

/** «Сезонність» (spec R-22): «Сезонні | Усі товари» in the address, the search and the page. */
export function useSeasonality() {
  const paging = useInsightPaging();
  const [view, setView] = useAddressValue('view', views, 'seasonal');
  const report = useGetSeasonalityQuery({
    onlySeasonal: view === 'seasonal',
    search: paging.delayedSearch,
    page: paging.page,
    pageSize: paging.pageSize,
  });

  return { ...paging, view, setView: paging.restart(setView), report };
}
