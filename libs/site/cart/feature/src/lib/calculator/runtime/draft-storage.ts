import { decodeDraft, encodeDraft } from '@site/cart/model';

import type { Pair } from '@site/cart/model';

const key = 'kedr_calc_v1';
let memory: { owner: Document; rows: Pair[]; unsaved: boolean } | undefined;
export function loadDraft() {
  const hash = location.hash === '#content' ? '' : location.hash;
  const incoming = hash ? decodeDraft(hash) : null;
  const fallback = memory?.owner === document ? memory.rows : [];
  try {
    const value = localStorage.getItem(key);
    const local = value === null ? [] : decodeDraft(value);
    return {
      local: memory?.owner === document && memory.unsaved ? fallback : (local ?? fallback),
      incoming,
      protected: local === null,
      invalid: Boolean(hash && !incoming),
    };
  } catch {
    return { local: fallback, incoming, protected: true, invalid: Boolean(hash && !incoming) };
  }
}
export function saveDraft(rows: Pair[], protect = false) {
  const pairs = rows.map(({ sku, quantity }) => ({ sku, quantity }));
  memory = { owner: document, rows: pairs, unsaved: true };
  if (protect) return false;
  try {
    if (rows.length) localStorage.setItem(key, encodeDraft(rows));
    else localStorage.removeItem(key);
    memory.unsaved = false;
    return true;
  } catch {
    return false;
  }
}
export async function shareDraft(rows: Pair[]) {
  const url = location.origin + location.pathname + encodeDraft(rows);
  try {
    await navigator.clipboard.writeText(url);
    return '';
  } catch {
    return url;
  }
}
