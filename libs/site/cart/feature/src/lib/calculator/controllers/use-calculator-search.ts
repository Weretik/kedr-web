'use client';

import { useEffect, useRef, useState } from 'react';

import type { CalculatorActions } from './calculator-actions';
import type { CalculatorProduct } from '@site/cart/model';
import type { CalculatorSearchState } from '@site/cart/ui';
import type { Locale } from '@site/core/i18n';

const SEARCH_DELAY_MS = 250;

/** Search field state: waits for a pause in typing, ignores answers to an older term. */
export function useCalculatorSearch(locale: Locale, search: CalculatorActions['search']) {
  const [term, setTerm] = useState('');
  const [state, setState] = useState<CalculatorSearchState>('idle');
  const [products, setProducts] = useState<CalculatorProduct[]>([]);
  const latest = useRef(0);

  useEffect(() => {
    const query = term.trim();
    const request = ++latest.current;
    if (query.length < 2) {
      setState('idle');
      setProducts([]);
      return;
    }
    setState('loading');
    const timer = setTimeout(() => {
      void search({ locale, term: query })
        .catch(() => ({ kind: 'failed' as const }))
        .then((result) => {
          if (request !== latest.current) return;
          setState(result.kind === 'ok' ? 'ok' : 'failed');
          setProducts(result.kind === 'ok' ? result.products : []);
        });
    }, SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [locale, search, term]);

  return { term, state, products, setTerm, reset: () => setTerm('') };
}
