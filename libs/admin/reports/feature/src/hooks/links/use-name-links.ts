import { useGetNameLinksQuery } from '@admin/reports/data-access';
import { insightDefaultPageSize } from '@admin/reports/model';
import { useState } from 'react';

import { useDelayedValue } from '../page-state/use-delayed-value';

import type { NameLinkKind } from '@admin/reports/model';

/** «Звʼязки назв»: products or buyers, only unlinked by default, a search, the page and its size. */
export function useNameLinks() {
  const [kind, setKind] = useState<NameLinkKind>('product');
  const [onlyUnlinked, setOnlyUnlinked] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(insightDefaultPageSize);
  const delayedSearch = useDelayedValue(search);

  const links = useGetNameLinksQuery({
    kind,
    onlyUnlinked,
    search: delayedSearch,
    page,
    pageSize,
  });

  return {
    kind,
    changeKind: (value: NameLinkKind) => {
      setKind(value);
      setSearch('');
      setPage(1);
    },
    onlyUnlinked,
    changeOnlyUnlinked: (value: boolean) => {
      setOnlyUnlinked(value);
      setPage(1);
    },
    search,
    changeSearch: (value: string) => {
      setSearch(value);
      setPage(1);
    },
    page,
    setPage,
    pageSize,
    changePageSize: (value: number) => {
      setPageSize(value);
      setPage(1);
    },
    links,
  };
}
