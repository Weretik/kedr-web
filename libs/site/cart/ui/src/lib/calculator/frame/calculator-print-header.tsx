import { calculatorPrintOnly } from './calculator-frame';
import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { Locale } from '@site/core/i18n';

/** Paper-only heading: company, print date and page address; rendered in the browser at print time. */
export function CalculatorPrintHeader({
  locale,
  company,
  printedAt,
  pageUrl,
}: {
  locale: Locale;
  company: string;
  printedAt: string;
  pageUrl: string;
}) {
  const copy = getCalculatorCopy(locale);
  return (
    <div className={calculatorPrintOnly}>
      <p className="text-lg font-bold">
        {company} · {copy.printTitle}
      </p>
      <p className="text-sm">
        {copy.printDate}: {printedAt} · {copy.printAddress}: {pageUrl}
      </p>
    </div>
  );
}
