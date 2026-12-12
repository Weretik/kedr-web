import { useEffect, useRef, useState } from 'react';

import { findProducts } from '../lookup/lookup-action';

import type { Locale } from '@site/core/i18n';

export function useSearch(locale: Locale) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hits, setHits] = useState<Awaited<ReturnType<typeof findProducts>>>();
  const [loading, setLoading] = useState(false);
  const generation = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      generation.current++;
      clearTimeout(timer.current);
    },
    [],
  );
  async function load(next = 1, slug?: string, term = query) {
    clearTimeout(timer.current);
    const id = ++generation.current;
    if (!term.trim()) return;
    setLoading(true);
    setPage(next);
    setHits(undefined);
    const value = await findProducts(locale, slug ?? term, next, !!slug).catch(() => null);
    if (id === generation.current) {
      setHits(value);
      setLoading(false);
    }
  }
  function change(value: string) {
    generation.current++;
    clearTimeout(timer.current);
    setQuery(value);
    setHits(undefined);
    setLoading(false);
    if (value.trim()) timer.current = setTimeout(() => void load(1, undefined, value), 300);
  }
  return { query, change, hits, page, load, loading };
}
