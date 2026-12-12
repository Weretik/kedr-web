'use client';

import { Button } from '@site/shared/ui';
import { ArrowRightIcon, LoaderCircleIcon } from 'lucide-react';
import { useId } from 'react';

import { CalculatorSendResult } from './calculator-send-result';
import { CheckoutContacts } from '../../checkout/form/checkout-contacts';
import { OrderLegalNote } from '../../checkout/summary/order-legal-note';
import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartCount, formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorOrderProps } from '../view/calculator-ui-props';

/** The register tape: totals in large figures, then the contacts and the send button on paper below. */
export function CalculatorTape(props: CalculatorOrderProps) {
  const {
    locale,
    totals,
    draft,
    fieldErrors,
    pending,
    canSubmit,
    onDraftChange,
    onFieldBlur,
    onSubmit,
  } = props;
  const copy = getCalculatorCopy(locale);
  const nothing = totals.orderablePositions === 0;
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 overflow-hidden rounded-lg shadow-(--oc-shadow)"
    >
      <div className="bg-(--oc-tape) p-5 text-(--oc-tape-fg)">
        <h2
          id={headingId}
          className="text-xs font-medium tracking-wide text-(--oc-tape-2) uppercase"
        >
          {copy.summary}
        </h2>
        <dl aria-live="polite" className="mt-3 grid gap-2 font-mono text-sm tabular-nums">
          <div className="flex justify-between gap-3">
            <dt className="font-sans text-(--oc-tape-2)">{copy.positions}</dt>
            <dd>{totals.orderablePositions}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="font-sans text-(--oc-tape-2)">{copy.totalUnits}</dt>
            <dd>{formatCartCount(locale, totals.units)}</dd>
          </div>
          {totals.blockedPositions > 0 && (
            <div className="flex justify-between gap-3">
              <dt className="font-sans text-(--oc-tape-2)">{copy.blocked}</dt>
              <dd>{totals.blockedPositions}</dd>
            </div>
          )}
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 border-t border-dashed border-(--oc-tape-rule) pt-3">
            <dt className="font-sans text-base font-semibold">{copy.total}</dt>
            <dd className="text-[2.125rem] leading-none font-semibold [overflow-wrap:anywhere]">
              {formatCartMoney(locale, totals.total)}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-(--oc-tape-2)">{copy.totalNote}</p>
      </div>
      <form
        noValidate
        data-print="hide"
        className="grid min-w-0 gap-4 bg-(--oc-paper) p-5 [&_input]:border-(--oc-rule-strong) [&_input]:bg-(--oc-paper) [&_textarea]:border-(--oc-rule-strong) [&_textarea]:bg-(--oc-paper)"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <CheckoutContacts
          locale={locale}
          draft={draft}
          fieldErrors={fieldErrors}
          disabled={pending}
          onDraftChange={onDraftChange}
          onFieldBlur={onFieldBlur}
        />
        <CalculatorSendResult {...props} />
        <Button
          type="submit"
          disabled={!canSubmit || pending || nothing}
          className="h-auto min-h-12 w-full py-3 whitespace-normal bg-(--oc-ink) text-(--oc-on-ink) hover:bg-(--oc-ink)/90"
        >
          {pending && (
            <LoaderCircleIcon aria-hidden className="motion-safe:animate-spin" strokeWidth={1.75} />
          )}
          {pending ? copy.sending : copy.send}
          {!pending && <ArrowRightIcon aria-hidden strokeWidth={1.75} />}
        </Button>
        {nothing && <p className="text-sm text-(--oc-ink-2)">{copy.nothingOrderable}</p>}
        <OrderLegalNote locale={locale} className="text-xs leading-relaxed text-(--oc-ink-2)" />
      </form>
    </section>
  );
}
