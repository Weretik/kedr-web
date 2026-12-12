import { formatPrice } from '@site/core/i18n';
import { useRef } from 'react';

import { calculatorCopy } from '../../i18n/calculator-copy';
import s from '../styles/worksheet.module.css';

import type { Review } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

type Props = {
  locale: Locale;
  text: string;
  review: Review;
  change: (value: string) => void;
  check: (text: string) => void;
  accept: () => void;
  close: () => void;
};
export function ImportReview({ locale, text, review, change, check, accept, close }: Props) {
  const c = calculatorCopy(locale);
  const input = useRef<HTMLTextAreaElement>(null);
  function correct(index: number) {
    const area = input.current;
    if (!area) return;
    const lines = area.value.split('\n');
    const start = lines.slice(0, index - 1).reduce((offset, line) => offset + line.length + 1, 0);
    area.focus();
    area.setSelectionRange(start, start + (lines[index - 1]?.length ?? 0));
  }
  const ready = review.filter((r) => !r.issue);
  return (
    <section className={s.paper}>
      <div className={s.bar}>
        <h2>{c.review}</h2>
        <button onClick={close}>{c.close}</button>
      </div>
      <label>
        {c.example}
        <textarea
          ref={input}
          aria-label={c.paste}
          rows={5}
          placeholder={'10421 × 20\n10422 20\n10423;40'}
          value={text}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <p>{c.limit}</p>
      <button onClick={() => check(text)}>{c.check}</button>
      {review.length > 0 && (
        <div aria-live="polite">
          {review.map(({ raw, index, issue, row }) => (
            <div key={index} className={issue ? s.warning : s.good}>
              <code>
                {index} · {raw}
              </code>{' '}
              {issue && (
                <button onClick={() => correct(index)}>
                  {c.correct} · {index}
                </button>
              )}
              <br />
              {issue
                ? c[issue]
                : row && row.name + ' · ' + formatPrice(locale, Number(row.price) * row.quantity)}
            </div>
          ))}
          {ready.length !== review.length && <p>{c.rest}</p>}
          {!!ready.length && (
            <button className={s.primary} onClick={accept}>
              {c.add} · {ready.length} / {review.length}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
