import {
  CalculatorSearch,
  ImportReview,
  worksheetStyles as s,
  calculatorCopy,
} from '@site/cart/ui';

import { useSearch } from './use-search';

import type { useWorksheet } from '../runtime/use-worksheet';
import type { Locale } from '@site/core/i18n';

export function Editor({
  locale,
  w,
  invalid,
}: {
  locale: Locale;
  w: ReturnType<typeof useWorksheet>;
  invalid: boolean;
}) {
  const search = useSearch(locale);
  const c = calculatorCopy(locale);
  function focus() {
    requestAnimationFrame(() => document.getElementById('article')?.focus());
  }
  if (w.text !== null)
    return (
      <ImportReview
        locale={locale}
        text={w.text}
        review={w.review}
        change={w.change}
        check={w.check}
        accept={() => {
          w.accept();
          focus();
        }}
        close={() => {
          w.change(null);
          focus();
        }}
      />
    );
  return (
    <>
      <div className={s.bar}>
        <CalculatorSearch
          locale={locale}
          {...search}
          add={(row) => {
            if (w.add([row])) {
              search.change('');
              focus();
            }
          }}
        />
        <button disabled={invalid} onClick={() => w.change('')}>
          + {c.paste}
        </button>
      </div>
      {!w.rows.length && !search.query && (
        <section className={s.paper}>
          <h2>{c.help}</h2>
          <h3>01　{c.first}</h3>
          <h3>02　{c.second}</h3>
          <p>{c.example}</p>
          <pre className={s.good}>{'10421 × 20\n10422 × 20\n10423 × 40'}</pre>
        </section>
      )}
    </>
  );
}
