import { act, renderHook } from '@testing-library/react';

import { useSubmission } from './use-submission';

const { send } = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock('../../actions/submit-quick-order', () => ({ submitQuickOrder: send }));
const rows = [{ sku: '1', name: 'A', slug: 'a', price: 2, inStock: true, quantity: 2 }];
it('guards invalid and duplicate sends, reuses uncertain keys and clears only on success', async () => {
  const done = vi.fn();
  const { result } = renderHook(() => useSubmission(rows, done));
  await act(async () => result.current.submit());
  expect(send).not.toHaveBeenCalled();
  act(() => {
    result.current.edit('firstName', 'Olena');
    result.current.edit('phone', '0501234567');
  });
  send
    .mockRejectedValueOnce(Error())
    .mockResolvedValueOnce({ kind: 'created', orderId: '12345678-abcd' });
  await act(async () => {
    await Promise.all([result.current.submit(), result.current.submit()]);
  });
  expect(send).toHaveBeenCalledTimes(1);
  expect(done).not.toHaveBeenCalled();
  await act(async () => result.current.submit());
  expect(send.mock.calls[0][0].requestKey).toEqual(send.mock.calls[1][0].requestKey);
  expect(done).toHaveBeenCalledOnce();
});
it('renews after a conflict and keeps the contact fields', async () => {
  send.mockReset().mockResolvedValue({ kind: 'conflict', messages: [] });
  const { result } = renderHook(() => useSubmission(rows, vi.fn()));
  act(() => {
    result.current.edit('firstName', 'Olena');
    result.current.edit('phone', '0501234567');
  });
  await act(async () => result.current.submit());
  expect(result.current.draft.firstName).toBe('Olena');
  await act(async () => result.current.submit());
  expect(send.mock.calls[0][0].requestKey).not.toEqual(send.mock.calls[1][0].requestKey);
});
