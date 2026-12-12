import { changed, mergeRows, parseList, reviewRows } from '@site/cart/model';
import { useState, useRef, useEffect, useEffectEvent } from 'react';

import { loadDraft, saveDraft } from './draft-storage';
import { resolveList } from '../lookup/resolve-list';

import type { Pair, Review, Row } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

export function useWorksheet(locale: Locale, locked = false) {
  const [rows, setRows] = useState<Row[]>([]);
  const [text, setText] = useState<string | null>(null);
  const [review, setReview] = useState<Review>([]);
  const [progress, setProgress] = useState<string | null>('');
  const [notice, setNotice] = useState<
    'changed' | 'limit' | 'overflow' | 'invalid' | 'syntax' | null
  >(null);
  const [storageError, setStorageError] = useState(false);
  const [incoming, setIncoming] = useState<Row[] | null>(null);
  const protect = useRef(false);
  const version = useRef(0);
  const applied = useRef(false);
  function commit(next: Row[]) {
    setRows(next);
    setStorageError(!saveDraft(next, protect.current));
  }
  function choose(replace: boolean) {
    if (incoming && replace) commit(incoming);
    setIncoming(null);
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  async function resolve(pairs: Pair[], id: number) {
    const products = await resolveList(
      locale,
      pairs.map((p) => p.sku),
      (v) => {
        if (version.current !== id) return false;
        setProgress(v);
        return true;
      },
    );
    return pairs.map((p) => ({ ...products[p.sku], quantity: p.quantity }));
  }
  const isLocked = useEffectEvent(() => locked);
  useEffect(() => {
    async function restore() {
      const id = ++version.current;
      setProgress('');
      setIncoming(null);
      const draft = loadDraft();
      protect.current = draft.protected;
      setStorageError(draft.protected);
      setNotice(draft.invalid ? 'invalid' : null);
      const current = await resolve(draft.local, id);
      if (id !== version.current) return;
      setRows(current);
      if (draft.incoming) {
        const linked = await resolve(draft.incoming, id);
        if (id !== version.current) return;
        if (current.length || draft.protected) setIncoming(linked);
        else commit(linked);
      }
      if (!draft.incoming || (!current.length && !draft.protected)) {
        if (location.hash && location.hash !== '#content')
          history.replaceState(history.state, '', location.pathname + location.search);
      }
      setProgress(null);
    }
    void restore();
    function sharedLink() {
      if (!isLocked() && location.hash && location.hash !== '#content') void restore();
    }
    window.addEventListener('hashchange', sharedLink);
    return () => {
      version.current++;
      window.removeEventListener('hashchange', sharedLink);
    };
  }, [locale]);
  function change(value: string | null) {
    setText(value);
    setReview([]);
    setNotice(null);
  }
  async function check(value: string) {
    change(value);
    const input = parseList(value);
    if (!input?.length) {
      setNotice(input ? 'syntax' : 'limit');
      return;
    }
    const id = ++version.current;
    setProgress('');
    const products = await resolveList(
      locale,
      input.flatMap((p) => (p.sku ? [p.sku] : [])),
      (v) => {
        if (id !== version.current) return false;
        setProgress(v);
        return true;
      },
    );
    if (id !== version.current) return;
    applied.current = false;
    setReview(reviewRows(value, rows, products));
    setProgress(null);
  }
  function add(newRows: Row[]) {
    const next = mergeRows(rows, newRows);
    if (next === rows) {
      setNotice(rows.length >= 100 ? 'limit' : 'overflow');
      return false;
    }
    commit(next);
    setNotice(null);
    return true;
  }
  function accept() {
    if (applied.current) return;
    const ready = review.filter((r) => !r.issue && r.row);
    if (!ready.length || !add(ready.flatMap((r) => (r.row ? [r.row] : [])))) return;
    applied.current = true;
    const remaining = review.filter((r) => r.issue);
    setReview(remaining);
    setText(
      remaining.length
        ? (text
            ?.split(/\r\n?|\n/)
            .map((line, i) => (remaining.some((r) => r.index === i + 1) ? line : ''))
            .join('\n') ?? null)
        : null,
    );
  }
  async function refresh() {
    const id = ++version.current;
    setProgress('');
    const next = await resolve(rows, id);
    if (id !== version.current) return false;
    setRows(next);
    setProgress(null);
    const different = changed(rows, next);
    setNotice(different ? 'changed' : null);
    return !different;
  }
  return {
    rows,
    commit,
    notice,
    busy: progress !== null,
    progress,
    storageError,
    incoming,
    choose,
    text,
    review,
    change,
    check,
    add,
    accept,
    refresh,
  };
}
