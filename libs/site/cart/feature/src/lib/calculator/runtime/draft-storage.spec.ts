import { loadDraft, saveDraft, shareDraft } from './draft-storage';

const rows = [{ sku: '1', quantity: 3 }];
afterEach(() => {
  localStorage.clear();
  history.replaceState(null, '', '/');
  vi.restoreAllMocks();
});
it('keeps local work until replacement and offers selectable fallback', async () => {
  expect(saveDraft(rows)).toBe(true);
  history.replaceState(null, '', '/#v1=2.5');
  expect(loadDraft()).toMatchObject({ local: rows, incoming: [{ sku: '2', quantity: 5 }] });
  expect(await shareDraft(rows)).toContain('#v1=1.3');
  expect(saveDraft([])).toBe(true);
  expect(localStorage.length).toBe(0);
});
it('protects unreadable drafts', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw Error();
  });
  expect(loadDraft().protected).toBe(true);
});
it('uses the in-document draft when a quota failure leaves stale storage', () => {
  localStorage.setItem('kedr_calc_v1', '#v1=3.1');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw Error();
  });
  expect(saveDraft(rows)).toBe(false);
  expect(loadDraft().local).toEqual(rows);
});
