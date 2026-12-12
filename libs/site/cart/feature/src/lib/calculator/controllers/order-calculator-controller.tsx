'use client';

import { CalculatorView } from '@site/cart/ui';

import { useCalculatorPaste } from './use-calculator-paste';
import { useCalculatorRuntime } from './use-calculator-runtime';
import { useCalculatorSearch } from './use-calculator-search';
import { useCalculatorTools } from './use-calculator-tools';
import { calculatorFieldErrors } from '../state/calculator-order';

import type { CalculatorActions } from './calculator-actions';
import type { CompanyContacts } from '@site/core/config';
import type { Locale } from '@site/core/i18n';

/** The client island of the calculator page: wires the stores and Server Functions into the view. */
export function OrderCalculatorController({
  locale,
  company,
  phone,
  title,
  actions,
}: {
  locale: Locale;
  company: string;
  phone: CompanyContacts['phone'];
  title: string;
  actions: CalculatorActions;
}) {
  const runtime = useCalculatorRuntime(locale, actions);
  const search = useCalculatorSearch(locale, actions.search);
  const paste = useCalculatorPaste(locale, actions.lookup, runtime.store);
  const tools = useCalculatorTools(locale, runtime, title);
  const { store, order, snapshot, orderSnapshot, lines, totals } = runtime;
  const locked = orderSnapshot.pending;
  const undo =
    snapshot.undo?.kind === 'removed'
      ? { kind: 'removed' as const, title: snapshot.undo.title }
      : snapshot.undo
        ? { kind: 'cleared' as const }
        : null;

  return (
    <CalculatorView
      locale={locale}
      company={company}
      print={tools.print}
      receipt={orderSnapshot.receipt}
      onPrint={tools.onPrint}
      onNewCalculation={order.reset}
      toolbar={{
        disabled: !snapshot.ready || lines.length === 0 || locked,
        shareState: tools.shareState,
        onShare: tools.onShare,
        onPrint: tools.onPrint,
        onClear: store.clear,
      }}
      notices={{
        notice: snapshot.notice,
        undo,
        shared: snapshot.shared ? { invalid: snapshot.shared.invalid } : null,
        storageOff: snapshot.storageOff,
        onDismissNotice: store.dismissNotice,
        onUndo: store.undo,
        onRestoreOwn: store.restoreOwn,
      }}
      search={{
        term: search.term,
        state: search.state,
        products: search.products,
        disabled: !snapshot.ready || locked,
        onTermChange: search.setTerm,
        onPick: (product) => {
          store.add([{ code: product.code, quantity: 1 }], [product]);
          search.reset();
        },
      }}
      paste={{ ...paste, disabled: !snapshot.ready || locked }}
      sheet={{
        lines,
        totals,
        ready: snapshot.ready,
        locked,
        flashCode: snapshot.flashCode,
        onQuantityChange: store.setQuantity,
        onRemove: store.remove,
        onRetryLookups: store.retryFailed,
      }}
      order={{
        totals,
        draft: orderSnapshot.draft,
        fieldErrors: calculatorFieldErrors(orderSnapshot),
        result: orderSnapshot.result,
        pending: orderSnapshot.pending,
        canSubmit: snapshot.ready && totals.orderablePositions > 0,
        phone,
        onDraftChange: order.setDraft,
        onFieldBlur: order.touch,
        onSubmit: () => void runtime.submit(),
      }}
      orderSheet={tools.orderSheet}
    />
  );
}
