import { act, renderHook, waitFor } from '@testing-library/react';

import { useWorksheet } from './use-worksheet';

const { lookup } = vi.hoisted(() => ({ lookup: vi.fn() }));
vi.mock('../lookup/lookup-action', () => ({ lookupCodes: lookup }));
const a = { sku: '1', name: 'A', slug: 'a', price: 2, inStock: true };
it('reviews a partial paste, adds once, requires review on repricing', async () => {
  localStorage.clear();
  lookup.mockResolvedValue({ '1': a });
  const { result } = renderHook(() => useWorksheet('uk'));
  await waitFor(() => expect(result.current.busy).toBe(false));
  await act(async () => result.current.check('1 3\n1 4\nbad'));
  act(() => {
    result.current.accept();
    result.current.accept();
  });
  expect(result.current.rows[0].quantity).toBe(7);
  expect(result.current.text).toContain('bad');
  lookup.mockResolvedValue({ '1': { ...a, price: 3 } });
  await act(async () => {
    expect(await result.current.refresh()).toBe(false);
  });
  expect(result.current.rows[0].price).toBe(3);
});
it.each([true, false])('asks before replacing a local draft (%s)', async (replace) => {
  localStorage.setItem('kedr_calc_v1', '#v1=1.3');
  history.replaceState(null, '', '/#v1=2.4');
  lookup.mockResolvedValue({ 1: a, 2: { ...a, sku: '2' } });
  const { result } = renderHook(() => useWorksheet('ru'));
  await waitFor(() => expect(result.current.incoming?.[0].quantity).toBe(4));
  expect(localStorage.getItem('kedr_calc_v1')).toBe('#v1=1.3');
  act(() => result.current.choose(replace));
  expect(result.current.rows[0].sku).toBe(replace ? '2' : '1');
  expect(location.hash).toBe('');
});
it('ignores skip links instead of treating them as a replacement calculation', async () => {
  history.replaceState(null, '', '/#content');
  const { result } = renderHook(() => useWorksheet('uk'));
  await waitFor(() => expect(result.current.busy).toBe(false));
  expect(result.current.notice).toBeNull();
  expect(location.hash).toBe('#content');
});
