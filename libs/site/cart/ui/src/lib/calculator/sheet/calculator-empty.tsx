import { PackageIcon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { Locale } from '@site/core/i18n';

export function CalculatorEmpty({ locale }: { locale: Locale }) {
  const copy = getCalculatorCopy(locale);
  return (
    <div className="grid justify-items-center gap-2 px-4 py-10 text-center">
      <PackageIcon aria-hidden className="size-8 text-(--oc-ink-3)" strokeWidth={1.5} />
      <p className="font-semibold">{copy.emptyTitle}</p>
      <p className="max-w-sm text-sm leading-relaxed text-(--oc-ink-2)">{copy.emptyText}</p>
    </div>
  );
}
