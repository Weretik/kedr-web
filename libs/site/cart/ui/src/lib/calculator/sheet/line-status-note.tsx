import { RotateCcwIcon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorLine } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

const tone = {
  warn: 'bg-(--oc-warn-bg) text-(--oc-warn)',
  bad: 'bg-(--oc-bad-bg) text-(--oc-bad)',
};

/** Words for a line that needs attention; an orderable line with an unchanged price shows nothing. */
export function LineStatusNote({
  locale,
  line,
  onRetry,
}: {
  locale: Locale;
  line: CalculatorLine;
  onRetry: () => void;
}) {
  const copy = getCalculatorCopy(locale);
  const chip = (text: string, kind: keyof typeof tone) => (
    <span className={`inline-flex rounded px-1.5 py-0.5 text-xs font-medium ${tone[kind]}`}>
      {text}
    </span>
  );
  switch (line.status) {
    case 'loading':
      return <span className="text-xs text-(--oc-ink-3)">{copy.loadingLine}</span>;
    case 'out-of-stock':
      return chip(`${copy.statusOutOfStock} · ${copy.notIncluded}`, 'bad');
    case 'not-public':
      return chip(`${copy.statusNotPublic} · ${copy.notIncluded}`, 'bad');
    case 'no-price':
      return chip(`${copy.statusNoPrice} · ${copy.notIncluded}`, 'warn');
    case 'lookup-failed':
      return (
        <span className="inline-flex flex-wrap items-center gap-2">
          {chip(copy.statusFailed, 'warn')}
          <button
            type="button"
            data-print="hide"
            className="inline-flex min-h-8 items-center gap-1 text-xs font-semibold underline underline-offset-4"
            onClick={onRetry}
          >
            <RotateCcwIcon aria-hidden className="size-3.5" strokeWidth={1.75} />
            {copy.retry}
          </button>
        </span>
      );
    case 'orderable':
      return line.previousUnitPrice === undefined
        ? null
        : chip(`${copy.priceChanged} ${formatCartMoney(locale, line.previousUnitPrice)}`, 'warn');
  }
}
