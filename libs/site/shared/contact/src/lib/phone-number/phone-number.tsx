'use client';

import { sendAnalyticsEvent } from '@site/shared/analytics';

import { maskPhone } from './mask-phone';

import type { MouseEvent } from 'react';

type PhoneNumberProps = {
  display: string;
  /** A shorter «show» label for tight rows such as the header. */
  compact?: boolean;
};

/** Opens every phone number of the page; the link or button around it does not get this click. */
function showNumbers(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
  document.documentElement.dataset['phoneShown'] = 'true';
  sendAnalyticsEvent({ name: 'show_phone' });
}

/**
 * A phone number that a computer user opens with a click, so that the interest is counted. The stylesheet of the
 * site picks the visible form and writes the hidden one with its «show» label, so the page text stays the number;
 * phones and browsers without scripts always see the full number.
 */
export function PhoneNumber({ display, compact = false }: PhoneNumberProps) {
  return (
    <>
      <span data-phone-full>{display}</span>
      {/* For the mouse only: the keyboard goes through the link or button around the number. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <span
        data-phone-masked={maskPhone(display)}
        data-compact={compact || undefined}
        className="cursor-pointer whitespace-nowrap"
        onClick={showNumbers}
      />
    </>
  );
}
