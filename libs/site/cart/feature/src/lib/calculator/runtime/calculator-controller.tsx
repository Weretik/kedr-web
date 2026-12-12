'use client';
import { totals, encodeDraft } from '@site/cart/model';
import {
  calculatorCopy,
  worksheetStyles as s,
  CalculatorSummary,
  CalculatorLines,
  CalculatorTools,
  OrderPanel,
} from '@site/cart/ui';
import { useState } from 'react';

import { shareDraft } from './draft-storage';
import { useSubmission } from './use-submission';
import { useWorksheet } from './use-worksheet';
import { Editor } from '../editor/editor';

import type { Locale } from '@site/core/i18n';

export function CalculatorController({ locale }: { locale: Locale }) {
  const [order, setOrder] = useState(false);
  const w = useWorksheet(locale, order);
  const [invalid, setInvalid] = useState(false);
  const [receipt, setReceipt] = useState<typeof w.rows>([]);
  const c = calculatorCopy(locale);
  const submission = useSubmission(w.rows, () => {
    setReceipt(w.rows);
    w.commit([]);
  });
  const list = receipt.length ? receipt : w.rows;
  const editing = !order && !w.incoming && w.text === null;
  const blocked = totals(w.rows).blocked;
  async function checkout() {
    if (!w.rows.length) {
      document.getElementById('article')?.focus();
      return;
    }
    if (!blocked && !invalid && (await w.refresh())) {
      setOrder(true);
      window.scrollTo(0, 0);
    }
  }
  return (
    <>
      {w.storageError && (
        <p className={s.warning} role="alert">
          {c.storage}
        </p>
      )}
      {w.notice && (
        <p className={s.warning} role="alert">
          {c[w.notice]}
        </p>
      )}
      {w.busy && (
        <p role="status">
          {c.loading} {w.progress}
        </p>
      )}
      {!w.busy && <time>{new Date().toLocaleDateString(locale === 'uk' ? 'uk-UA' : 'ru-UA')}</time>}
      <div className={s.layout}>
        <div className={s.main}>
          {w.incoming && !order ? (
            <section className={s.paper}>
              <h2>{c.incoming}</h2>
              {w.incoming.map((r) => (
                <p key={r.sku}>
                  {r.sku} · {r.name} × {r.quantity}
                </p>
              ))}
              <button
                className={s.primary}
                onClick={() => {
                  setInvalid(false);
                  w.change(null);
                  w.choose(true);
                }}
              >
                {c.replace}
              </button>
              <button
                onClick={() => {
                  setInvalid(false);
                  w.choose(false);
                }}
              >
                {c.keep}
              </button>
            </section>
          ) : order ? (
            <OrderPanel
              locale={locale}
              {...submission}
              back={() => {
                setReceipt([]);
                submission.reset();
                setOrder(false);
              }}
            />
          ) : (
            <fieldset disabled={w.busy}>
              {!w.busy && <Editor locale={locale} w={w} invalid={invalid} />}
              {editing && !!list.length && (
                <>
                  {blocked && <button onClick={() => void w.refresh()}>{c.retry}</button>}
                  <CalculatorLines
                    locale={locale}
                    rows={list}
                    invalid={setInvalid}
                    edit={(sku, quantity) =>
                      w.commit(list.map((r) => (r.sku === sku ? { ...r, quantity } : r)))
                    }
                    remove={(sku) => w.commit(list.filter((r) => r.sku !== sku))}
                  />
                  {!invalid && (
                    <CalculatorTools
                      key={encodeDraft(list)}
                      locale={locale}
                      share={() => shareDraft(list)}
                    />
                  )}
                </>
              )}
            </fieldset>
          )}
        </div>
        <CalculatorSummary
          rows={list}
          locale={locale}
          action={editing ? checkout : undefined}
          disabled={w.busy || invalid}
        />
      </div>
    </>
  );
}
