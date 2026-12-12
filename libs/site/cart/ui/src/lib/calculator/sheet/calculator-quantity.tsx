'use client';

import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { Locale } from '@site/core/i18n';

const stepButton =
  'grid size-11 shrink-0 place-items-center text-(--oc-ink) hover:bg-(--oc-paper-2) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-40 sm:size-9';

/** Quantity of one line: typed values are committed on Enter or blur; a rejected value returns to the last one. */
export function CalculatorQuantity({
  locale,
  title,
  quantity,
  disabled,
  onChange,
}: {
  locale: Locale;
  title: string;
  quantity: number;
  disabled: boolean;
  onChange: (quantity: number) => boolean;
}) {
  const copy = getCalculatorCopy(locale);
  const [typed, setTyped] = useState<string | null>(null);
  const commit = () => {
    if (typed === null) return;
    const value = Number(typed.trim());
    setTyped(null);
    if (typed.trim() !== String(quantity)) onChange(value);
  };
  return (
    <div className="inline-flex h-11 items-stretch overflow-hidden rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) sm:h-9">
      <button
        type="button"
        className={stepButton}
        aria-label={`${copy.decrease}: ${title}`}
        disabled={disabled || quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        <MinusIcon aria-hidden className="size-4" strokeWidth={1.75} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={`${copy.quantity}: ${title}`}
        className="w-14 min-w-0 border-x border-(--oc-rule) bg-transparent text-center font-mono text-base tabular-nums outline-none focus-visible:bg-(--oc-paper-2) disabled:opacity-60 sm:w-12 sm:text-sm"
        value={typed ?? String(quantity)}
        disabled={disabled}
        onChange={(event) => setTyped(event.currentTarget.value.replace(/[^\d]/g, '').slice(0, 4))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') commit();
          if (event.key === 'Escape') setTyped(null);
        }}
      />
      <button
        type="button"
        className={stepButton}
        aria-label={`${copy.increase}: ${title}`}
        disabled={disabled || quantity >= 1000}
        onClick={() => onChange(quantity + 1)}
      >
        <PlusIcon aria-hidden className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
