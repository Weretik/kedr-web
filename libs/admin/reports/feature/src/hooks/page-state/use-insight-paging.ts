import { insightDefaultPageSize } from '@admin/reports/model';
import { useState } from 'react';

import { useDelayedValue } from './use-delayed-value';

/**
 * The search, the page and its size of an insight table (spec admin/reports/002 R-24). `restart`
 * wraps a filter setter so a new filter opens the first page again.
 */
export function useInsightPaging() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(insightDefaultPageSize);
  const delayedSearch = useDelayedValue(search);
  const restart =
    <T>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setPage(1);
    };

  return {
    search,
    setSearch: restart(setSearch),
    delayedSearch,
    page,
    setPage,
    pageSize,
    setPageSize: restart(setPageSize),
    restart,
  };
}
