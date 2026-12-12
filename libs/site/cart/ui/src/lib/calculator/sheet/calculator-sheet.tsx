'use client';

import { CalculatorEmpty } from './calculator-empty';
import { CalculatorRow } from './calculator-row';
import { CalculatorSkeleton } from './calculator-skeleton';
import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartCount, formatCartMoney } from '../../i18n/cart-format';
import { calculatorPrintOnly } from '../frame/calculator-frame';

import type { CalculatorSheetProps } from '../view/calculator-ui-props';

const head = 'pb-2 pr-3 text-left text-xs font-medium uppercase tracking-wide text-(--oc-ink-3)';

/** The ruled order sheet: lines with prices, quantities and sums, and the running total under them. */
export function CalculatorSheet(props: CalculatorSheetProps) {
  const { locale, lines, totals, ready, flashCode } = props;
  const copy = getCalculatorCopy(locale);
  if (!ready) return <CalculatorSkeleton locale={locale} />;
  if (lines.length === 0) return <CalculatorEmpty locale={locale} />;
  return (
    <div className="min-w-0">
      <table className="w-full border-collapse text-sm max-sm:block">
        <caption className="sr-only">{copy.sheet}</caption>
        <thead className="border-b-2 border-(--oc-ink) max-sm:sr-only">
          <tr>
            <th scope="col" className={head} data-print="hide">
              <span className="sr-only">{copy.noPhoto}</span>
            </th>
            <th scope="col" className={head}>
              {copy.product}
            </th>
            <th scope="col" className={`${head} text-right`}>
              {copy.price}
            </th>
            <th scope="col" className={head}>
              {copy.quantity}
            </th>
            <th scope="col" className={`${head} text-right`}>
              {copy.sum}
            </th>
            <th scope="col" className={head} data-print="hide">
              <span className="sr-only">{copy.remove}</span>
            </th>
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {lines.map((line) => (
            <CalculatorRow
              key={line.entry.code}
              {...props}
              line={line}
              flash={flashCode === line.entry.code}
            />
          ))}
        </tbody>
      </table>
      <p className="flex flex-wrap items-baseline justify-end gap-x-4 gap-y-1 border-t-2 border-(--oc-ink) pt-3 text-sm">
        <span className="text-(--oc-ink-2)">
          {copy.positions}:{' '}
          <span className="font-mono tabular-nums">{totals.orderablePositions}</span> ·{' '}
          {copy.totalUnits}:{' '}
          <span className="font-mono tabular-nums">{formatCartCount(locale, totals.units)}</span>
        </span>
        <span className="font-semibold">
          {copy.total}:{' '}
          <span className="font-mono text-lg tabular-nums">
            {formatCartMoney(locale, totals.total)}
          </span>
        </span>
      </p>
      <p className={`${calculatorPrintOnly} mt-4 text-xs`}>{copy.printNote}</p>
    </div>
  );
}
