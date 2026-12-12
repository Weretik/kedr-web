'use client';

import { InfoIcon, TriangleAlertIcon, XIcon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorNotice, CalculatorNoticesProps } from '../view/calculator-ui-props';
import type { CalculatorCopy } from '../../i18n/calculator-copy';

const noticeText = (copy: CalculatorCopy, notice: CalculatorNotice): string => {
  switch (notice.kind) {
    case 'merged':
      return copy.noticeMerged;
    case 'overflow':
      return `${copy.noticeOverflow} ${notice.codes.join(', ')}`;
    case 'limit':
      return `${copy.noticeLimit} ${notice.skipped}`;
    case 'invalid-quantity':
      return copy.noticeQuantity;
  }
};

const linkButton =
  'min-h-11 rounded-md px-2 font-semibold underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

/** Shared-link banner, storage warning, last-change notice and the undo toast. */
export function CalculatorNotices(props: CalculatorNoticesProps) {
  const { locale, notice, undo, shared, storageOff, onDismissNotice, onUndo, onRestoreOwn } = props;
  const copy = getCalculatorCopy(locale);
  return (
    <div className="grid min-w-0 gap-2 empty:hidden" data-print="hide">
      {shared && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-(--oc-rule-strong) bg-(--oc-paper) px-3 py-2 text-sm">
          <InfoIcon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
          <span className="min-w-0 flex-1">
            {copy.noticeShared}
            {shared.invalid.length > 0 &&
              ` · ${copy.noticeSharedInvalid} ${shared.invalid.join(', ')}`}
          </span>
          <button type="button" className={linkButton} onClick={onRestoreOwn}>
            {copy.restoreOwn}
          </button>
        </div>
      )}
      {storageOff && <p className="text-sm text-(--oc-ink-3)">{copy.storageOff}</p>}
      <div role="status" aria-live="polite" className="contents">
        {notice && (
          <div className="flex items-start gap-2 rounded-md bg-(--oc-warn-bg) px-3 py-2 text-sm text-(--oc-warn)">
            <TriangleAlertIcon aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              {noticeText(copy, notice)}
            </span>
            <button
              type="button"
              aria-label={copy.dismiss}
              className="grid size-8 shrink-0 place-items-center rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              onClick={onDismissNotice}
            >
              <XIcon aria-hidden className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
        {undo && (
          <div className="fixed inset-x-4 bottom-24 z-40 mx-auto flex max-w-md items-center gap-3 rounded-lg bg-(--oc-tape) px-4 py-2 text-sm text-(--oc-tape-fg) shadow-lg motion-safe:animate-in motion-safe:fade-in-0 lg:bottom-6">
            <span className="min-w-0 flex-1 truncate">
              {undo.kind === 'removed' ? `${copy.removedLine} ${undo.title}` : copy.cleared}
            </span>
            <button type="button" className={linkButton} onClick={onUndo}>
              {copy.undo}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
