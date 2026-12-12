import { LOCALE_LANGUAGE_TAGS } from '@site/core/i18n';

import type { Locale } from '@site/core/i18n';

type PrintWindow = Pick<Window, 'print'> & {
  requestAnimationFrame: (callback: (time: number) => void) => number;
};

/** Renders the paper-only header first, then opens the browser print dialog (no PDF library). */
export async function printCalculation(win: PrintWindow, prepare: () => void): Promise<void> {
  prepare();
  await new Promise<void>((resolve) => win.requestAnimationFrame(() => resolve()));
  win.print();
}

export function formatPrintDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(LOCALE_LANGUAGE_TAGS[locale], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
