import { act, renderHook, waitFor } from '@testing-library/react';

import { useSearch } from './use-search';

const { find } = vi.hoisted(() => ({ find: vi.fn() }));
vi.mock('../lookup/lookup-action', () => ({ findProducts: find }));
it('drops a late answer', async () => {
  let finish!: (v: null) => void;
  find
    .mockReturnValueOnce(
      new Promise((r) => {
        finish = r;
      }),
    )
    .mockResolvedValue({ models: [], products: [], pages: 1 });
  const { result } = renderHook(() => useSearch('uk'));
  act(() => result.current.change('old'));
  await waitFor(() => expect(find).toHaveBeenCalled());
  act(() => result.current.change('new'));
  await waitFor(() => expect(result.current.hits?.pages).toBe(1));
  await act(async () => finish(null));
  expect(result.current.hits?.pages).toBe(1);
});
