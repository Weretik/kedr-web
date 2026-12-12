import { localizedPath } from '@site/core/i18n';
import { ArrowLeftIcon, ClipboardPasteIcon, SearchIcon, SendIcon } from 'lucide-react';
import Link from 'next/link';

import { CALCULATOR_EXAMPLE_LINES, getCalculatorCopy } from '../../i18n/calculator-copy';

import type { Locale } from '@site/core/i18n';

/** Server text above the tool: back link, H1, lead and the three steps with list examples. */
export function CalculatorIntro({ locale }: { locale: Locale }) {
  const copy = getCalculatorCopy(locale);
  const steps = [
    { icon: SearchIcon, text: copy.stepFind },
    { icon: ClipboardPasteIcon, text: copy.stepCheck },
    { icon: SendIcon, text: copy.stepSend },
  ];
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_372px] lg:items-end lg:gap-8">
      <div className="min-w-0">
        <Link
          href={localizedPath(locale, '/catalog')}
          data-print="hide"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-(--oc-ink-2) underline-offset-4 hover:text-(--oc-ink) hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeftIcon aria-hidden className="size-4" strokeWidth={1.75} />
          {copy.back}
        </Link>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-(--oc-ink-2)">{copy.lead}</p>
      </div>
      <details data-print="hide" className="group min-w-0 text-sm lg:open:pb-0">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
          {copy.howTo}
          <span aria-hidden className="text-(--oc-ink-3) transition-transform group-open:rotate-90">
            ›
          </span>
        </summary>
        <ol className="mt-2 grid gap-2.5">
          {steps.map(({ icon: Icon, text }, index) => (
            <li key={text} className="flex gap-3 leading-relaxed text-(--oc-ink-2)">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-(--oc-rule-strong) font-mono text-xs text-(--oc-ink)">
                {index + 1}
              </span>
              <span className="min-w-0 pt-0.5">
                <Icon
                  aria-hidden
                  className="mr-1.5 inline size-4 align-[-3px]"
                  strokeWidth={1.75}
                />
                {text}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-(--oc-ink-3)">{copy.examples}</p>
        <pre className="mt-1 overflow-x-auto rounded-md bg-(--oc-paper-2) px-3 py-2 font-mono text-xs leading-relaxed">
          {CALCULATOR_EXAMPLE_LINES.join('\n')}
        </pre>
      </details>
    </div>
  );
}
