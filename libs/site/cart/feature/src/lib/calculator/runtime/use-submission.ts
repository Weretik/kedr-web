import {
  buildCheckoutCommand,
  formatPhoneInput,
  reason,
  validateCheckoutDraft,
} from '@site/cart/model';
import { useRef, useState, useEffect } from 'react';

import { submitQuickOrder } from '../../actions/submit-quick-order';
import { createOrderAttempt } from '../../state/order-attempt';

import type {
  Row,
  CheckoutDraft,
  CheckoutField,
  CheckoutResult,
  CheckoutFieldErrors,
} from '@site/cart/model';

const empty = { firstName: '', phone: '', comment: '' };
export function useSubmission(rows: Row[], done: () => void) {
  const [draft, setDraft] = useState<CheckoutDraft>(empty);
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [pending, setPending] = useState(false);
  const lock = useRef(false);
  const attempt = useRef(createOrderAttempt());
  useEffect(() => {
    if (!pending && result?.kind !== 'uncertain') return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [pending, result]);
  function edit(field: CheckoutField, value: string) {
    if (lock.current) return;
    setDraft((old) => ({ ...old, [field]: field === 'phone' ? formatPhoneInput(value) : value }));
    setErrors((old) => ({ ...old, [field]: [] }));
    setResult(null);
  }
  function blur(field: CheckoutField) {
    const { fieldErrors } = validateCheckoutDraft(draft);
    setErrors((old) => ({ ...old, [field]: fieldErrors[field] }));
  }
  async function submit() {
    if (lock.current || result?.kind === 'created' || !rows.length || rows.some(reason)) return;
    const parsed = buildCheckoutCommand(
      draft,
      rows.map((r) => ({
        variantId: r.sku,
        quantity: r.quantity,
        snapshot: { title: r.name, unitPrice: Number(r.price), slug: r.slug, currency: 'UAH' },
      })),
    );
    if (!parsed.ok) {
      setErrors(parsed.fieldErrors);
      setResult({ kind: 'validation', fieldErrors: parsed.fieldErrors, messages: [] });
      return;
    }
    lock.current = true;
    setPending(true);
    setResult(null);
    try {
      const command = { ...parsed.command, requestKey: attempt.current.keyFor(parsed.command) };
      const answer = await submitQuickOrder(command);
      attempt.current.finish(answer);
      setResult(answer);
      if (answer.kind === 'created') {
        setDraft(empty);
        done();
      }
      if (answer.kind === 'validation') setErrors(answer.fieldErrors);
    } catch {
      setResult({ kind: 'uncertain', messages: [] });
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return {
    draft,
    errors,
    edit,
    blur,
    pending,
    result,
    submit,
    reset: () => {
      setResult(null);
      setErrors({});
    },
  };
}
