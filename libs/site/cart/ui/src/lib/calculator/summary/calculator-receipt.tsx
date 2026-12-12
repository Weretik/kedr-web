'use client';

import { Button } from '@site/shared/ui';
import { CheckIcon, PrinterIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { getCartCopy } from '../../i18n/cart-copy';
import { formatCartCount, formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorReceiptView } from '../view/calculator-ui-props';
import type { Locale } from '@site/core/i18n';

const shortOrderNumber = (orderId: string) => orderId.replace(/-/g, '').slice(0, 8).toUpperCase();

/** After a created order: the short number, the sent lines read-only, print and a new calculation. */
export function CalculatorReceipt({
  locale,
  receipt,
  onPrint,
  onNew,
}: {
  locale: Locale;
  receipt: CalculatorReceiptView;
  onPrint: () => void;
  onNew: () => void;
}) {
  const copy = getCalculatorCopy(locale);
  const cart = getCartCopy(locale);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const sent = receipt.lines.filter((line) => line.status === 'orderable');
  return (
    <section
      role="status"
      className="mx-auto grid w-full max-w-2xl min-w-0 gap-5 rounded-lg bg-(--oc-paper) p-5 shadow-(--oc-shadow) sm:p-8"
    >
      <div className="text-center">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-(--oc-ok-bg) text-(--oc-ok)">
          <CheckIcon aria-hidden className="size-7" strokeWidth={1.75} />
        </div>
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold tracking-tight outline-none">
          {cart.successTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-(--oc-ink-2)">
          {cart.successText}
        </p>
      </div>
      <dl className="grid gap-2 border-y-2 border-(--oc-ink) py-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-(--oc-ink-2)">{cart.reference}</dt>
          <dd className="font-mono text-lg font-semibold tracking-wider">
            {shortOrderNumber(receipt.orderId)}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-(--oc-ink-2)">
            {copy.positions} · {copy.totalUnits}
          </dt>
          <dd className="font-mono tabular-nums">
            {receipt.totals.orderablePositions} · {formatCartCount(locale, receipt.totals.units)}
          </dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <dt className="font-semibold">{copy.total}</dt>
          <dd className="font-mono text-2xl font-semibold tabular-nums">
            {formatCartMoney(locale, receipt.totals.total)}
          </dd>
        </div>
      </dl>
      <div>
        <h3 className="text-sm font-semibold">{copy.sentLines}</h3>
        <ul className="mt-2 grid text-sm">
          {sent.map((line) => (
            <li
              key={line.entry.code}
              className="flex justify-between gap-3 border-b border-(--oc-rule) py-2"
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">
                <span className="mr-2 font-mono text-xs text-(--oc-ink-3)">{line.entry.code}</span>
                {line.product?.title}
              </span>
              <span className="shrink-0 font-mono tabular-nums">
                {line.entry.quantity} {copy.units}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2" data-print="hide">
        <Button
          type="button"
          className="h-11 bg-(--oc-ink) text-(--oc-on-ink) hover:bg-(--oc-ink)/90"
          onClick={onNew}
        >
          {copy.newCalculation}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-11 border border-(--oc-rule-strong)"
          onClick={onPrint}
        >
          <PrinterIcon aria-hidden strokeWidth={1.75} />
          {copy.print}
        </Button>
      </div>
    </section>
  );
}
