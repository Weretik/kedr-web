import { cn } from '@site/shared/ui';

import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorProduct } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

/** The listbox of the search combobox: code, name and price; the exact code is marked. */
export function SearchSuggestions({
  locale,
  id,
  term,
  products,
  active,
  onPick,
  onHover,
}: {
  locale: Locale;
  id: string;
  term: string;
  products: CalculatorProduct[];
  active: number;
  onPick: (product: CalculatorProduct) => void;
  onHover: (index: number) => void;
}) {
  const copy = getCalculatorCopy(locale);
  return (
    <ul
      id={id}
      role="listbox"
      aria-label={copy.searchLabel}
      className="absolute inset-x-0 top-full z-30 mt-1 max-h-[min(24rem,60dvh)] overflow-y-auto rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) py-1 shadow-(--oc-shadow)"
    >
      {products.map((product, index) => (
        // Keyboard choice lives on the combobox input (aria-activedescendant); options take pointer input only.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events
        <li
          key={product.code}
          id={`${id}-${index}`}
          role="option"
          aria-selected={index === active}
          className={cn(
            'grid cursor-pointer grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-3 px-3 py-2.5 text-sm',
            index === active && 'bg-(--oc-paper-2)',
          )}
          onMouseDown={(event) => event.preventDefault()}
          onMouseEnter={() => onHover(index)}
          onClick={() => onPick(product)}
        >
          <span className="font-mono text-xs tabular-nums text-(--oc-ink-2)">{product.code}</span>
          <span className="min-w-0">
            <span className="block [overflow-wrap:anywhere]">{product.title}</span>
            {String(product.code) === term.trim() && (
              <span className="text-xs font-medium text-(--oc-ok)">{copy.exactCode}</span>
            )}
          </span>
          <span className="font-mono text-xs whitespace-nowrap tabular-nums">
            {product.unitPrice != null ? formatCartMoney(locale, product.unitPrice) : '—'}
          </span>
        </li>
      ))}
    </ul>
  );
}
