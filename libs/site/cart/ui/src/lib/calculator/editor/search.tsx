import { isCartQuantity, reason } from '@site/cart/model';
import { formatPrice } from '@site/core/i18n';
import { SearchIcon } from 'lucide-react';

import { calculatorCopy } from '../../i18n/calculator-copy';
import s from '../styles/worksheet.module.css';

import type { Row, Product } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';
import type { KeyboardEvent } from 'react';

type Props = {
  locale: Locale;
  query: string;
  change: (value: string) => void;
  page: number;
  load: (n: number, slug?: string) => void;
  hits?: { products: Product[]; models: { name: string; slug: string }[]; pages: number } | null;
  loading: boolean;
  add: (row: Row) => void;
};
export function Search({ locale, query, change, page, load, hits, loading, add }: Props) {
  const c = calculatorCopy(locale);
  function navigate(e: KeyboardEvent<HTMLElement>) {
    const group = e.currentTarget.closest('[role="search"]');
    if (!group) return;
    if (e.key === 'Escape') {
      change('');
      document.getElementById('article')?.focus();
    }
    if (e.key === 'Enter' && e.target === document.getElementById('article')) {
      e.preventDefault();
      load(1);
    }
    if (
      ['ArrowDown', 'ArrowUp'].includes(e.key) &&
      !(e.target instanceof HTMLInputElement && e.target.type === 'number')
    ) {
      const controls = Array.from(
        group.querySelectorAll<HTMLElement>('input,button:not(:disabled)'),
      );
      const next =
        controls.indexOf(document.activeElement as HTMLElement) + (e.key === 'ArrowDown' ? 1 : -1);
      if (controls[next]) {
        e.preventDefault();
        controls[next].focus();
      }
    }
  }
  return (
    <div className={s.search} role="search">
      <label className={s.field}>
        <SearchIcon size={19} />
        <input
          onKeyDown={navigate}
          id="article"
          aria-label={c.query}
          placeholder={c.query}
          maxLength={100}
          value={query}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <div role="status">
        {loading ? (
          c.loading
        ) : hits === null ? (
          <button onKeyDown={navigate} onClick={() => load(page)}>
            {c.failed}
          </button>
        ) : hits && !hits.models.length && !hits.products.length ? (
          c.none
        ) : null}
      </div>
      {hits && (
        <div className={s.results}>
          {hits.models.map((m) => (
            <button onKeyDown={navigate} key={m.slug} onClick={() => load(page, m.slug)}>
              {m.name} →
            </button>
          ))}
          {hits.products.map((p) => {
            const issue = reason(p);
            return (
              <form
                key={p.sku}
                onSubmit={(e) => {
                  e.preventDefault();
                  const quantity = Number(new FormData(e.currentTarget).get('quantity'));
                  if (!issue && isCartQuantity(quantity)) add({ ...p, quantity });
                }}
              >
                <span>
                  <b>{p.name}</b>
                  <br />
                  {p.sku} · {p.price ? formatPrice(locale, p.price) : '—'} ·{' '}
                  {issue ? c[issue] : c.available}
                </span>
                {!issue && (
                  <>
                    <input
                      onKeyDown={navigate}
                      type="number"
                      name="quantity"
                      aria-label={c.qty + ' ' + p.name}
                      required
                      min={1}
                      max={1000}
                      defaultValue={1}
                    />
                    <button onKeyDown={navigate} className={s.primary}>
                      {c.add}
                    </button>
                  </>
                )}
              </form>
            );
          })}
          {hits.pages > 1 && (
            <div>
              <button onKeyDown={navigate} disabled={page <= 1} onClick={() => load(page - 1)}>
                ←
              </button>{' '}
              {page} / {hits.pages}{' '}
              <button
                onKeyDown={navigate}
                disabled={page >= hits.pages}
                onClick={() => load(page + 1)}
              >
                →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
