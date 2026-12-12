'use client';

import { Button } from '@site/shared/ui';
import { EraserIcon, PrinterIcon, Share2Icon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorToolbarProps } from '../view/calculator-ui-props';

const toolClass =
  'h-11 gap-1.5 rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) px-3 text-(--oc-ink) hover:bg-(--oc-paper-2) max-sm:px-2.5';

/** Share, print and clear for the whole calculation; disabled while it is empty or being sent. */
export function CalculatorToolbar({
  locale,
  disabled,
  shareState,
  onShare,
  onPrint,
  onClear,
}: CalculatorToolbarProps) {
  const copy = getCalculatorCopy(locale);
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2" data-print="hide">
      <div role="toolbar" aria-label={copy.toolbar} className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="ghost"
          className={toolClass}
          disabled={disabled}
          onClick={onShare}
        >
          <Share2Icon aria-hidden strokeWidth={1.75} />
          {copy.share}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className={toolClass}
          disabled={disabled}
          onClick={onPrint}
        >
          <PrinterIcon aria-hidden strokeWidth={1.75} />
          {copy.print}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className={toolClass}
          disabled={disabled}
          onClick={onClear}
        >
          <EraserIcon aria-hidden strokeWidth={1.75} />
          {copy.clear}
        </Button>
      </div>
      <p role="status" className="min-w-0 text-sm text-(--oc-ink-2)">
        {shareState === 'copied' ? copy.copied : shareState === 'failed' ? copy.shareFailed : ''}
      </p>
    </div>
  );
}
