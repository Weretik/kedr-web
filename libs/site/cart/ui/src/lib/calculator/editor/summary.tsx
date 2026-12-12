import { totals } from '@site/cart/model';
import { formatPrice } from '@site/core/i18n';

import { calculatorCopy } from '../../i18n/calculator-copy';
import rail from '../styles/summary.module.css';
import s from '../styles/worksheet.module.css';

import type { Row } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

export function Summary({
  locale,
  rows,
  action,
  disabled,
}: {
  locale: Locale;
  rows: Row[];
  action?: () => void;
  disabled?: boolean;
}) {
  const { sum, units, blocked } = totals(rows);
  const c = calculatorCopy(locale);
  return (
    <aside className={rail.summary}>
      <div aria-live="polite">
        <span>{blocked ? c.partial : c.total}</span>
        <strong>{formatPrice(locale, sum)}</strong>
        <span>
          {rows.length} поз. · {units} шт.
        </span>
      </div>
      {action && (
        <button disabled={disabled || blocked} className={s.primary} onClick={action}>
          {rows.length ? c.checkout : c.add} →
        </button>
      )}
      <p>{c.delivery}</p>
    </aside>
  );
}
