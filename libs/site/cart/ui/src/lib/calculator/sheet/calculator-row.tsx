'use client';

import { cn } from '@site/shared/ui';
import { ImageOffIcon, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { CalculatorQuantity } from './calculator-quantity';
import { LineStatusNote } from './line-status-note';
import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartMoney } from '../../i18n/cart-format';
import { calculatorFlash } from '../frame/calculator-frame';

import type { CalculatorSheetProps } from '../view/calculator-ui-props';
import type { CalculatorLine } from '@site/cart/model';

type RowProps = Pick<
  CalculatorSheetProps,
  'locale' | 'locked' | 'onQuantityChange' | 'onRemove' | 'onRetryLookups'
> & {
  line: CalculatorLine;
  flash: boolean;
};

const lineSum = (price: number, quantity: number) => (Math.round(price * 100) * quantity) / 100;

/** One ruled line: a table row from 640 px, a two-row card on phones; blocked lines are greyed without a sum. */
export function CalculatorRow({
  locale,
  line,
  locked,
  flash,
  onQuantityChange,
  onRemove,
  onRetryLookups,
}: RowProps) {
  const copy = getCalculatorCopy(locale);
  const { entry, product, status } = line;
  const title = product?.title ?? `${copy.code} ${entry.code}`;
  const orderable = status === 'orderable' && product?.unitPrice != null;
  const muted = !orderable && status !== 'loading';
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const photo = product?.imageUrl && failedImage !== product.imageUrl ? product.imageUrl : null;
  return (
    <tr
      className={cn(
        'border-b border-(--oc-rule) align-middle max-sm:relative max-sm:grid max-sm:grid-cols-[3rem_minmax(0,1fr)] max-sm:pr-12 max-sm:gap-x-3 max-sm:gap-y-2 max-sm:py-3',
        flash && calculatorFlash,
      )}
    >
      <td className="py-2.5 pr-3 max-sm:row-span-2 max-sm:p-0 sm:w-14" data-print="hide">
        {photo ? (
          <Image
            src={photo}
            onError={() => setFailedImage(photo)}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            className={cn(
              'size-12 rounded border border-(--oc-rule) bg-white object-contain',
              muted && 'opacity-50 grayscale',
            )}
          />
        ) : (
          <span
            role="img"
            aria-label={copy.noPhoto}
            className="grid size-12 place-items-center rounded border border-(--oc-rule) text-(--oc-ink-3)"
          >
            <ImageOffIcon aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
        )}
      </td>
      <td className={cn('min-w-0 py-2.5 pr-3 max-sm:p-0', muted && 'text-(--oc-ink-3)')}>
        <p className="font-medium leading-snug [overflow-wrap:anywhere]">{title}</p>
        <p className="mt-0.5 font-mono text-xs text-(--oc-ink-3) tabular-nums">
          {copy.code} {entry.code}
          {product?.unitPrice != null && (
            <span className="sm:hidden"> · {formatCartMoney(locale, product.unitPrice)}</span>
          )}
        </p>
        <div className="mt-1 empty:hidden">
          <LineStatusNote locale={locale} line={line} onRetry={onRetryLookups} />
        </div>
      </td>
      <td className="py-2.5 pr-3 text-right font-mono text-sm whitespace-nowrap tabular-nums max-sm:hidden">
        {product?.unitPrice != null ? formatCartMoney(locale, product.unitPrice) : '—'}
      </td>
      <td className="py-2.5 pr-3 max-sm:col-start-2 max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 max-sm:p-0">
        <span data-print="hide">
          <CalculatorQuantity
            locale={locale}
            title={title}
            quantity={entry.quantity}
            disabled={locked}
            onChange={(quantity) => onQuantityChange(entry.code, quantity)}
          />
        </span>
        <span className="hidden font-mono tabular-nums print:inline">
          {entry.quantity} {copy.units}
        </span>
        <span className="font-mono font-semibold whitespace-nowrap tabular-nums sm:hidden">
          {orderable ? formatCartMoney(locale, lineSum(product.unitPrice!, entry.quantity)) : '—'}
        </span>
      </td>
      <td className="py-2.5 pr-2 text-right font-mono font-semibold whitespace-nowrap tabular-nums max-sm:hidden">
        {orderable ? formatCartMoney(locale, lineSum(product.unitPrice!, entry.quantity)) : '—'}
      </td>
      <td
        className="py-2.5 text-right max-sm:absolute max-sm:right-0 max-sm:top-2 sm:w-12"
        data-print="hide"
      >
        <button
          type="button"
          aria-label={`${copy.remove}: ${title}`}
          disabled={locked}
          className="grid size-11 place-items-center rounded-md text-(--oc-ink-3) hover:bg-(--oc-paper-2) hover:text-(--oc-bad) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-40 sm:size-9"
          onClick={() => onRemove(entry.code)}
        >
          <Trash2Icon aria-hidden className="size-4" strokeWidth={1.75} />
        </button>
      </td>
    </tr>
  );
}
