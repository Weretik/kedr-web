'use client';

import { CalculatorSearch } from '../add/calculator-search';
import { PastePanel } from '../add/paste-panel';
import { CalculatorNotices } from '../frame/calculator-notices';
import { CalculatorPrintHeader } from '../frame/calculator-print-header';
import { CalculatorToolbar } from '../frame/calculator-toolbar';
import { CalculatorSheet } from '../sheet/calculator-sheet';
import { CalculatorBottomBar } from '../summary/calculator-bottom-bar';
import { CalculatorReceipt } from '../summary/calculator-receipt';
import { CalculatorTape } from '../summary/calculator-tape';
import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorViewProps } from './calculator-ui-props';

/** The interactive tool: the sheet with search and paste on the left, the tape on the right (below on phones). */
export function CalculatorView(props: CalculatorViewProps) {
  const { locale, company, print, receipt } = props;
  const copy = getCalculatorCopy(locale);
  if (receipt) {
    return (
      <CalculatorReceipt
        locale={locale}
        receipt={receipt}
        onPrint={props.onPrint}
        onNew={props.onNewCalculation}
      />
    );
  }
  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_372px] lg:items-start lg:gap-8">
      <section
        aria-label={copy.sheet}
        data-calculator-sheet=""
        className="grid min-w-0 gap-4 rounded-lg border border-(--oc-rule) bg-(--oc-paper) p-4 shadow-(--oc-shadow) sm:p-6"
      >
        {print && <CalculatorPrintHeader locale={locale} company={company} {...print} />}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-(--oc-ink) pb-3"
          data-print="hide"
        >
          <h2 className="text-lg font-bold tracking-tight">{copy.sheet}</h2>
          <CalculatorToolbar locale={locale} {...props.toolbar} />
        </div>
        <div
          className="grid min-w-0 gap-2 rounded-md bg-(--oc-paper-2) p-3 sm:p-4"
          data-print="hide"
        >
          <CalculatorSearch locale={locale} {...props.search} />
          <PastePanel locale={locale} {...props.paste} />
        </div>
        <CalculatorNotices locale={locale} {...props.notices} />
        <CalculatorSheet locale={locale} {...props.sheet} />
      </section>
      <aside className="min-w-0 max-sm:hidden lg:sticky lg:top-4" data-print="hide">
        <CalculatorTape locale={locale} {...props.order} />
      </aside>
      <CalculatorBottomBar locale={locale} {...props.order} {...props.orderSheet} />
    </div>
  );
}
