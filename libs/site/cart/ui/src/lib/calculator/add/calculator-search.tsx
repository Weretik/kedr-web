'use client';

import { LoaderCircleIcon, SearchIcon } from 'lucide-react';
import { useId, useState } from 'react';

import { SearchSuggestions } from './search-suggestions';
import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorSearchProps } from '../view/calculator-ui-props';

/** The first row of the sheet: a combobox that finds products by code or name; Enter adds the active one. */
export function CalculatorSearch({
  locale,
  term,
  state,
  products,
  disabled,
  onTermChange,
  onPick,
}: CalculatorSearchProps) {
  const copy = getCalculatorCopy(locale);
  const id = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const expanded = open && state === 'ok' && products.length > 0;
  const message =
    open && term.trim().length >= 2
      ? state === 'loading'
        ? copy.searchLoading
        : state === 'failed'
          ? copy.searchFailed
          : state === 'ok' && products.length === 0
            ? copy.searchEmpty
            : ''
      : '';
  const pick = (index: number) => {
    const product = products[index];
    if (!product) return;
    onPick(product);
    setActive(0);
  };
  return (
    <div className="relative min-w-0">
      <label htmlFor={`${id}-input`} className="text-sm font-semibold">
        {copy.searchLabel}
      </label>
      <div className="relative mt-1.5">
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-(--oc-ink-3)"
          strokeWidth={1.75}
        />
        <input
          id={`${id}-input`}
          type="search"
          role="combobox"
          autoComplete="off"
          aria-expanded={expanded}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={expanded ? `${id}-list-${active}` : undefined}
          aria-describedby={`${id}-hint`}
          maxLength={100}
          disabled={disabled}
          value={term}
          placeholder={copy.searchPlaceholder}
          className="h-12 w-full min-w-0 rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) pr-10 pl-10 text-base outline-none placeholder:text-(--oc-ink-3) focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
          onChange={(event) => {
            onTermChange(event.currentTarget.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && expanded) setActive((active + 1) % products.length);
            else if (event.key === 'ArrowUp' && expanded)
              setActive((active - 1 + products.length) % products.length);
            else if (event.key === 'Enter' && expanded) pick(active);
            else if (event.key === 'Escape') setOpen(false);
            else return;
            event.preventDefault();
          }}
        />
        {state === 'loading' && (
          <LoaderCircleIcon
            aria-hidden
            className="absolute top-1/2 right-3 size-5 -translate-y-1/2 text-(--oc-ink-3) motion-safe:animate-spin"
            strokeWidth={1.75}
          />
        )}
        {expanded && (
          <SearchSuggestions
            locale={locale}
            id={`${id}-list`}
            term={term}
            products={products}
            active={active}
            onPick={(product) => pick(products.indexOf(product))}
            onHover={setActive}
          />
        )}
      </div>
      <p id={`${id}-hint`} className="mt-1.5 text-xs text-(--oc-ink-3)">
        {copy.searchHint}
      </p>
      <p role="status" className="text-sm text-(--oc-ink-2) empty:hidden">
        {message}
      </p>
    </div>
  );
}
