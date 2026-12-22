'use client';

import { useEffect } from 'react';

import { contactClickEvent } from './contact-click';
import { sendAnalyticsEvent } from './send-analytics-event';

/** One listener for every contact link and copy button of the site; renders nothing. */
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const name = contactClickEvent(event.target);
      if (name) sendAnalyticsEvent({ name });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
