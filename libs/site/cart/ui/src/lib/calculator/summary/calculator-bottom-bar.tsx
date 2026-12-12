'use client';

import { Button, Sheet, SheetContent, SheetDescription, SheetTitle } from '@site/shared/ui';

import { CalculatorTape } from './calculator-tape';
import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { formatCartMoney } from '../../i18n/cart-format';

import type { CalculatorOrderProps } from '../view/calculator-ui-props';

/** Below 1024 px: the total stays on screen; «Оформити» opens the tape with the form as a bottom sheet. */
export function CalculatorBottomBar(
  props: CalculatorOrderProps & { open: boolean; onOpenChange: (open: boolean) => void },
) {
  const { locale, totals, open, onOpenChange } = props;
  const copy = getCalculatorCopy(locale);
  return (
    <>
      <div
        data-print="hide"
        className="sticky bottom-0 z-30 -mx-4 flex items-center gap-3 border-t border-(--oc-rule-strong) bg-(--oc-paper) px-4 py-3 shadow-(--oc-shadow) lg:hidden"
      >
        <p className="min-w-0 flex-1">
          <span className="block text-xs text-(--oc-ink-2)">
            {copy.total} · {copy.positions}: {totals.orderablePositions}
          </span>
          <span className="block font-mono text-xl font-semibold tabular-nums [overflow-wrap:anywhere]">
            {formatCartMoney(locale, totals.total)}
          </span>
        </p>
        <Button
          type="button"
          className="h-12 bg-(--oc-ink) px-5 text-(--oc-on-ink) hover:bg-(--oc-ink)/90"
          disabled={totals.orderablePositions === 0}
          onClick={() => onOpenChange(true)}
        >
          {copy.checkout}
        </Button>
      </div>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          closeLabel={copy.close}
          className="inset-x-0 top-auto bottom-0 max-h-[90dvh] w-full max-w-none rounded-t-2xl border-t border-l-0 bg-(--oc-desk) p-3 pt-12"
        >
          <SheetTitle className="sr-only">{copy.summary}</SheetTitle>
          <SheetDescription>{copy.totalNote}</SheetDescription>
          <CalculatorTape {...props} />
        </SheetContent>
      </Sheet>
    </>
  );
}
