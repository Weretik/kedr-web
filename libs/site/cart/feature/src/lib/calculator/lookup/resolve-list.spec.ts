import { resolveList } from './resolve-list';

const { lookup } = vi.hoisted(() => ({ lookup: vi.fn().mockRejectedValue(Error()) }));
vi.mock('./lookup-action', () => ({ lookupCodes: lookup }));
it('deduplicates and stops between batches', async () => {
  const rows = await resolveList('uk', ['1', '2', '2', '3', '4', '5', '6'], () => false);
  expect(lookup).toHaveBeenCalledOnce();
  expect(rows['1'].problem).toBe('failed');
  expect(rows['6']).toBeUndefined();
});
