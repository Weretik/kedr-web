import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { Locale } from '@site/core/i18n';

/** Before the browser restores the calculation: ruled placeholder rows of the empty sheet's height. */
export function CalculatorSkeleton({ locale }: { locale: Locale }) {
  const copy = getCalculatorCopy(locale);
  return (
    <div role="status" aria-busy="true" className="grid gap-0 py-2">
      <span className="sr-only">{copy.restoring}</span>
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="flex items-center gap-3 border-b border-(--oc-rule) py-3">
          <span className="size-12 shrink-0 rounded bg-(--oc-paper-2) motion-safe:animate-pulse" />
          <span className="h-4 flex-1 rounded bg-(--oc-paper-2) motion-safe:animate-pulse" />
          <span className="h-4 w-20 rounded bg-(--oc-paper-2) motion-safe:animate-pulse" />
        </div>
      ))}
    </div>
  );
}
