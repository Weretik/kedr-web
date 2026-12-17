import { useGetSeasonalityQuery } from '@admin/reports/data-access';
import { seasonViews } from '@admin/reports/model';

import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';

/** «Сезонність» (spec R-22): «Сезонні | Усі товари» in the address, the search and the page. */
export function useSeasonality() {
  const paging = useInsightPaging();
  const [view, setView] = useAddressValue('view', seasonViews, 'seasonal');
  const report = useGetSeasonalityQuery({
    onlySeasonal: view === 'seasonal',
    search: paging.delayedSearch,
    page: paging.page,
    pageSize: paging.pageSize,
  });

  return { ...paging, view, setView: paging.restart(setView), report };
}
