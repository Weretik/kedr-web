import { calculatorCopy, printStyles, worksheetStyles as s } from '@site/cart/ui';
import { localizedPath } from '@site/core/i18n';
import Link from 'next/link';

import { CalculatorController } from './calculator-controller';

import type { Locale } from '@site/core/i18n';

export function CalculatorPage({ locale }: { locale: Locale }) {
  const c = calculatorCopy(locale);
  return (
    <section className={[s.sheet, printStyles.document].join(' ')}>
      <Link href={localizedPath(locale, '/catalog')}>← {c.catalog}</Link>
      <h1>{c.title}</h1>
      <CalculatorController key={locale} locale={locale} />
    </section>
  );
}
