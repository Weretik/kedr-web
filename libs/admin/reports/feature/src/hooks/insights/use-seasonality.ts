import { useGetSeasonalityQuery } from '@admin/reports/data-access';
import { useState } from 'react';

import { useAddressValue } from './use-address-value';
import { useDelayedValue } from '../sales/use-delayed-value';

export type SeasonView = 'seasonal' | 'all';
const views: readonly SeasonView[] = ['seasonal', 'all'];

/** «Сезонність» (spec R-22): «Сезонні | Усі товари» in the address, the search and the page. */
export function useSeasonality() {
  const [view, setView] = useAddressValue('view', views, 'seasonal');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(50);
  const delayedSearch = useDelayedValue(search);
  const report = useGetSeasonalityQuery({
    onlySeasonal: view === 'seasonal',
    search: delayedSearch,
    page,
    pageSize,
  });
  const restart =
    <T>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setPage(1);
    };

  return {
    view,
    setView: restart(setView),
    search,
    setSearch: restart(setSearch),
    page,
    setPage,
    pageSize,
    setPageSize: restart(setPageSize),
    report,
  };
}
