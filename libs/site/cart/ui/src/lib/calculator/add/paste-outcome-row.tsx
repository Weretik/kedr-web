import { CircleCheckIcon, CircleXIcon, TriangleAlertIcon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorCopy } from '../../i18n/calculator-copy';
import type { PasteOutcome } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

type Tone = 'ok' | 'warn' | 'bad';

const describe = (copy: CalculatorCopy, outcome: PasteOutcome): [string, Tone] => {
  switch (outcome.kind) {
    case 'recognised':
      return [copy.outcomeRecognised, 'ok'];
    case 'merged':
      return [copy.outcomeMerged, 'ok'];
    case 'quantity-assumed':
      return [copy.outcomeAssumed, 'warn'];
    case 'recognised-unavailable':
      return [copy.outcomeUnavailable, 'warn'];
    case 'ambiguous':
      return [copy.outcomeAmbiguous, 'warn'];
    case 'not-found':
      return [outcome.failed ? copy.outcomeFailed : copy.outcomeNotFound, 'bad'];
    case 'bad-quantity':
      return [copy.outcomeBadQuantity, 'bad'];
    case 'unreadable':
      return [copy.outcomeUnreadable, 'bad'];
  }
};

const ICONS = { ok: CircleCheckIcon, warn: TriangleAlertIcon, bad: CircleXIcon };
const COLORS = { ok: 'text-(--oc-ok)', warn: 'text-(--oc-warn)', bad: 'text-(--oc-bad)' };

/** One pasted line and what happened to it, in words and an icon; ambiguous lines offer the choices. */
export function PasteOutcomeRow({
  locale,
  outcome,
  chosen,
  skipped,
  onChoose,
  onSkip,
}: {
  locale: Locale;
  outcome: PasteOutcome;
  chosen: number | undefined;
  skipped: boolean;
  onChoose: (code: number) => void;
  onSkip: () => void;
}) {
  const copy = getCalculatorCopy(locale);
  const [text, tone] = describe(copy, outcome);
  const Icon = ICONS[tone];
  const product = 'product' in outcome ? outcome.product : null;
  return (
    <li
      data-problem={tone === 'ok' ? undefined : ''}
      tabIndex={tone === 'ok' ? undefined : -1}
      className={`grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 gap-y-1 border-b border-(--oc-rule) py-2.5 text-sm ${skipped ? 'opacity-50' : ''}`}
    >
      <Icon aria-hidden className={`mt-0.5 size-4 ${COLORS[tone]}`} strokeWidth={1.75} />
      <div className="min-w-0">
        <p className="font-mono text-xs text-(--oc-ink-3) [overflow-wrap:anywhere]">
          {copy.line} {outcome.lineNumber}: {outcome.raw}
        </p>
        <p className={`font-medium ${COLORS[tone]}`}>{skipped ? copy.skipped : text}</p>
        {product && (
          <p className="[overflow-wrap:anywhere]">
            {product.title} ·{' '}
            <span className="font-mono tabular-nums">
              {'quantity' in outcome ? outcome.quantity : ''} {copy.units}
            </span>
            {product.unitPrice != null && (
              <span className="font-mono text-(--oc-ink-2)">
                {' '}
                · {formatCartMoney(locale, product.unitPrice)}
              </span>
            )}
          </p>
        )}
        {outcome.kind === 'ambiguous' && !skipped && (
          <fieldset className="mt-1.5 grid gap-1">
            <legend className="sr-only">{copy.choose}</legend>
            {outcome.choices.map((choice) => (
              <label
                key={choice.code}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded px-1 hover:bg-(--oc-paper-2)"
              >
                <input
                  type="radio"
                  name={`paste-${outcome.lineNumber}`}
                  checked={chosen === choice.code}
                  onChange={() => onChoose(choice.code)}
                  className="size-4 accent-(--oc-ink)"
                />
                <span className="font-mono text-xs tabular-nums text-(--oc-ink-2)">
                  {choice.code}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{choice.title}</span>
              </label>
            ))}
          </fieldset>
        )}
        {tone !== 'ok' && !skipped && (
          <button
            type="button"
            className="mt-1 min-h-9 text-xs font-semibold underline underline-offset-4"
            onClick={onSkip}
          >
            {copy.skip}
          </button>
        )}
      </div>
    </li>
  );
}
