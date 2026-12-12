'use client';
import { isCartQuantity, reason } from '@site/cart/model';
import { formatPrice } from '@site/core/i18n';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

import { calculatorCopy } from '../../i18n/calculator-copy';
import s from '../styles/lines.module.css';

import type { Row } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

type Props = {
  locale: Locale;
  rows: Row[];
  edit: (sku: string, q: number) => void;
  remove: (sku: string) => void;
  invalid: (bad: boolean) => void;
};
export function Lines({ locale, rows, edit, remove, invalid }: Props) {
  const c = calculatorCopy(locale);
  const [bad, setBad] = useState<Record<string, string>>({});
  function update(sku: string, value: string | null) {
    const next = { ...bad };
    const q = Number(value);
    if (value === null) {
      delete next[sku];
      remove(sku);
    } else if (/^\d+$/.test(value) && isCartQuantity(q)) {
      delete next[sku];
      edit(sku, q);
    } else next[sku] = value;
    setBad(next);
    invalid(Object.keys(next).length !== 0);
  }
  return (
    <table className={s.lines}>
      <thead>
        <tr>
          <th>{c.item}</th>
          <th>{c.unit}</th>
          <th>{c.qty}</th>
          <th>{c.sum}</th>
          <th aria-label={c.remove} />
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const issue = reason(r);
          return (
            <tr key={r.sku}>
              <td>
                <strong>{r.name}</strong>
                <br />
                <code>{r.sku}</code> ·{' '}
                <span className={issue ? s.error : s.ok}>{issue ? c[issue] : c.available}</span>
              </td>
              <td>{r.price ? formatPrice(locale, r.price) : '—'}</td>
              <td>
                <div className={s.step}>
                  <button
                    aria-label={'− ' + r.name}
                    disabled={r.quantity === 1}
                    onClick={() => update(r.sku, String(r.quantity - 1))}
                  >
                    −
                  </button>
                  <input
                    aria-label={c.qty + ' ' + r.name}
                    inputMode="numeric"
                    aria-invalid={r.sku in bad}
                    value={bad[r.sku] ?? r.quantity}
                    onChange={(e) => update(r.sku, e.target.value)}
                  />
                  <button
                    aria-label={'+ ' + r.name}
                    disabled={r.quantity === 1000}
                    onClick={() => update(r.sku, String(r.quantity + 1))}
                  >
                    +
                  </button>
                </div>
                <span className={s.print}>{r.quantity}</span>
                {r.sku in bad && (
                  <span role="alert" className={s.error}>
                    {c.syntax}
                  </span>
                )}
              </td>
              <td>
                <b>{r.price ? formatPrice(locale, r.price * r.quantity) : '—'}</b>
              </td>
              <td>
                <button aria-label={c.remove + ' ' + r.name} onClick={() => update(r.sku, null)}>
                  <Trash2 size={17} />
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
