import {
  buildCalculatorCommand,
  formatPhoneInput,
  getCalculatorTotals,
  validateCheckoutDraft,
} from '@site/cart/model';

import { createOrderAttempt } from '../../state/order-attempt';

import type {
  CalculatorLine,
  CheckoutDraft,
  CheckoutField,
  CheckoutFieldErrors,
  CheckoutResult,
} from '@site/cart/model';
import type { CalculatorReceiptView } from '@site/cart/ui';

export type CalculatorSubmitAction = (command: unknown) => Promise<CheckoutResult>;

export interface CalculatorOrderSnapshot {
  draft: CheckoutDraft;
  touched: Record<CheckoutField, boolean>;
  pending: boolean;
  result: CheckoutResult | null;
  receipt: CalculatorReceiptView | null;
}

const EMPTY_ORDER: CalculatorOrderSnapshot = {
  draft: { firstName: '', phone: '', comment: '' },
  touched: { firstName: false, phone: false, comment: false },
  pending: false,
  result: null,
  receipt: null,
};
const ALL_TOUCHED = { firstName: true, phone: true, comment: true };

/** Contacts and sending of the calculator through the existing quick order; one request in flight, one key per attempt. */
export function createCalculatorOrder(
  submitAction: CalculatorSubmitAction,
  newRequestKey?: () => string,
) {
  let snapshot = EMPTY_ORDER;
  let inFlight: Promise<void> | undefined;
  const listeners = new Set<() => void>();
  const attempt = createOrderAttempt(newRequestKey);
  const update = (patch: Partial<CalculatorOrderSnapshot>) => {
    snapshot = { ...snapshot, ...patch };
    listeners.forEach((listener) => listener());
  };

  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => EMPTY_ORDER,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setDraft: (field: CheckoutField, value: string) => {
      if (snapshot.pending) return;
      const result = snapshot.result?.kind === 'validation' ? null : snapshot.result;
      update({
        draft: { ...snapshot.draft, [field]: field === 'phone' ? formatPhoneInput(value) : value },
        result,
      });
    },
    touch: (field: CheckoutField) => {
      if (!snapshot.pending && !snapshot.touched[field])
        update({ touched: { ...snapshot.touched, [field]: true } });
    },
    submit: (lines: readonly CalculatorLine[]): Promise<void> => {
      if (inFlight) return inFlight;
      const parsed = buildCalculatorCommand(snapshot.draft, lines);
      if (!parsed.ok) {
        update({
          touched: ALL_TOUCHED,
          result: { kind: 'validation', fieldErrors: parsed.fieldErrors, messages: parsed.issues },
        });
        return Promise.resolve();
      }
      const command = { ...parsed.command, requestKey: attempt.keyFor(parsed.command) };
      const sent = { lines: [...lines], totals: getCalculatorTotals(lines) };
      // The lock is set before subscribers hear about it: a second click returns the same promise.
      inFlight = Promise.resolve()
        .then(() => submitAction(command))
        .catch((): CheckoutResult => ({ kind: 'uncertain', messages: [] }))
        .then((result) => {
          attempt.finish(result);
          inFlight = undefined;
          update(
            result.kind === 'created'
              ? { ...EMPTY_ORDER, result, receipt: { orderId: result.orderId, ...sent } }
              : { pending: false, result, touched: ALL_TOUCHED },
          );
        });
      update({ pending: true, result: null });
      return inFlight;
    },
    reset: () => {
      if (!snapshot.pending) update(EMPTY_ORDER);
    },
  };
}

export type CalculatorOrder = ReturnType<typeof createCalculatorOrder>;

/** Local errors of touched fields, then the server's field errors of the last send. */
export function calculatorFieldErrors(snapshot: CalculatorOrderSnapshot): CheckoutFieldErrors {
  const local = validateCheckoutDraft(snapshot.draft).fieldErrors;
  const errors: CheckoutFieldErrors = {};
  for (const field of ['firstName', 'phone', 'comment'] as CheckoutField[]) {
    if (snapshot.touched[field] && local[field]) errors[field] = local[field];
  }
  if (snapshot.result?.kind === 'validation') Object.assign(errors, snapshot.result.fieldErrors);
  return errors;
}
