'use client';

import { useState } from 'react';

import { formatPrintDate, printCalculation } from '../platform/print-calculation';
import { shareCalculation } from '../platform/share-calculation';

import type { CalculatorRuntime } from './use-calculator-runtime';
import type { Locale } from '@site/core/i18n';

/** Share link, print and the phone order sheet. */
export function useCalculatorTools(locale: Locale, runtime: CalculatorRuntime, title: string) {
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [print, setPrint] = useState<{ printedAt: string; pageUrl: string } | null>(null);
  const [orderSheetOpen, setOrderSheetOpen] = useState(false);

  const share = async () => {
    const url = runtime.persistence.shareUrl(runtime.snapshot.entries);
    const outcome = await shareCalculation({ url, title }, navigator);
    setShareState(outcome === 'copied' ? 'copied' : outcome === 'failed' ? 'failed' : 'idle');
  };
  const printNow = () =>
    void printCalculation(window, () =>
      setPrint({
        printedAt: formatPrintDate(locale, new Date()),
        pageUrl: window.location.href.split('#')[0] ?? '',
      }),
    );

  return {
    shareState,
    print,
    orderSheet: { open: orderSheetOpen, onOpenChange: setOrderSheetOpen },
    onShare: () => void share(),
    onPrint: printNow,
    resetShare: () => setShareState('idle'),
  };
}
