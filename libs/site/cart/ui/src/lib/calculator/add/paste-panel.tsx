'use client';

import { Button } from '@site/shared/ui';
import { ClipboardPasteIcon, LoaderCircleIcon } from 'lucide-react';
import { useId } from 'react';

import { PasteResults } from './paste-results';
import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorPasteProps } from '../view/calculator-ui-props';

/** Inline paste panel under the search: the list on the left of the results, never in a modal. */
export function PastePanel(props: CalculatorPasteProps) {
  const {
    locale,
    open,
    text,
    recognising,
    outcomes,
    disabled,
    onOpenChange,
    onTextChange,
    onInsertExample,
    onRecognise,
  } = props;
  const copy = getCalculatorCopy(locale);
  const id = useId();
  return (
    <div className="min-w-0" data-print="hide">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        disabled={disabled}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline disabled:opacity-50"
        onClick={() => onOpenChange(!open)}
      >
        <ClipboardPasteIcon aria-hidden className="size-4" strokeWidth={1.75} />
        {open ? copy.pasteClose : copy.pasteOpen}
      </button>
      {open && (
        <div id={`${id}-panel`} className="mt-2 grid min-w-0 gap-4 lg:grid-cols-2">
          <div className="grid min-w-0 content-start gap-2">
            <label htmlFor={`${id}-text`} className="text-sm font-medium">
              {copy.pasteLabel}
            </label>
            <textarea
              id={`${id}-text`}
              rows={8}
              value={text}
              disabled={disabled || recognising}
              placeholder={copy.pastePlaceholder}
              className="min-h-40 w-full min-w-0 resize-y rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) p-3 font-mono text-base leading-relaxed outline-none placeholder:text-(--oc-ink-3) focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
              onChange={(event) => onTextChange(event.currentTarget.value)}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                className="h-11 bg-(--oc-ink) text-(--oc-on-ink) hover:bg-(--oc-ink)/90"
                disabled={disabled || recognising || text.trim().length === 0}
                onClick={onRecognise}
              >
                {recognising && (
                  <LoaderCircleIcon
                    aria-hidden
                    className="motion-safe:animate-spin"
                    strokeWidth={1.75}
                  />
                )}
                {recognising ? copy.recognising : copy.recognise}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-11"
                disabled={disabled || recognising}
                onClick={onInsertExample}
              >
                {copy.insertExample}
              </Button>
            </div>
          </div>
          <div aria-live="polite" className="min-w-0">
            {outcomes && <PasteResults {...props} outcomes={outcomes} />}
          </div>
        </div>
      )}
    </div>
  );
}
