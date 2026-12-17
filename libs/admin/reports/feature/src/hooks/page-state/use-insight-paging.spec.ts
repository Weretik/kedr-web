import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useInsightPaging } from './use-insight-paging';

describe('useInsightPaging', () => {
  it('opens on the first page of 50 rows', () => {
    const { result } = renderHook(() => useInsightPaging());

    expect(result.current).toMatchObject({ search: '', page: 1, pageSize: 50 });
  });

  it('goes back to the first page when the search, the page size or a filter changes', () => {
    const { result } = renderHook(() => useInsightPaging());
    const filter: string[] = [];
    const setFilter = (value: string) => filter.push(value);

    act(() => result.current.setPage(3));
    act(() => result.current.setSearch('ручка'));
    expect(result.current).toMatchObject({ search: 'ручка', page: 1 });

    act(() => result.current.setPage(2));
    act(() => result.current.setPageSize(100));
    expect(result.current).toMatchObject({ pageSize: 100, page: 1 });

    act(() => result.current.setPage(4));
    act(() => result.current.restart(setFilter)('buyers'));
    expect(filter).toEqual(['buyers']);
    expect(result.current.page).toBe(1);
  });
});
