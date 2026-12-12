'use client';
import { useEffect, useRef } from 'react';

import { CheckoutContacts } from '../../checkout/form/checkout-contacts';
import { calculatorCopy } from '../../i18n/calculator-copy';
import s from '../styles/worksheet.module.css';

import type {
  CheckoutDraft,
  CheckoutField,
  CheckoutResult,
  CheckoutFieldErrors,
} from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

type Props = {
  locale: Locale;
  draft: CheckoutDraft;
  errors: CheckoutFieldErrors;
  edit: (field: CheckoutField, value: string) => void;
  blur: (field: CheckoutField) => void;
  pending: boolean;
  result: CheckoutResult | null;
  submit: () => void;
  back: () => void;
};
export function OrderPanel({
  locale,
  draft,
  errors,
  edit,
  blur,
  pending,
  result,
  submit,
  back,
}: Props) {
  const c = calculatorCopy(locale);
  const alert = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (result) alert.current?.focus();
  }, [result]);
  if (result?.kind === 'created')
    return (
      <section className={s.paper} role="status">
        <h2>✓ {c.created}</h2>
        <code>№ {result.orderId.slice(0, 8).toUpperCase()}</code>
        <p>{c.delivery}</p>
        <button className={s.primary} onClick={back}>
          {c.newOrder}
        </button>
      </section>
    );
  return (
    <form
      className={s.paper}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!new FormData(e.currentTarget).get('company_website')) submit();
      }}
    >
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="sr-only"
      />
      <CheckoutContacts
        locale={locale}
        draft={draft}
        fieldErrors={errors}
        disabled={pending}
        onDraftChange={edit}
        onFieldBlur={blur}
      />
      {result && (
        <div ref={alert} tabIndex={-1} role="alert" className={s.warning}>
          {c[result.kind]}
          {result.kind === 'conflict' && result.messages.map((m, i) => <p key={i}>{m}</p>)}
        </div>
      )}
      <div className={s.bar}>
        <button type="button" disabled={pending} onClick={back}>
          {c.back}
        </button>
        <button className={s.primary} disabled={pending} aria-live="polite">
          {pending ? c.pending : result?.kind === 'uncertain' ? c.retry : c.send}
        </button>
      </div>
    </form>
  );
}
