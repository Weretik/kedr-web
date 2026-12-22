/** A GA4 event: its name and parameters. Parameters never carry personal data of the buyer. */
export type AnalyticsEvent = { name: string; params?: Record<string, unknown> };

declare global {
  interface Window {
    /** Defined by the GA4 snippet of `SiteAnalytics`, only when the admin saved an id. */
    gtag?: (command: 'event', name: string, params: Record<string, unknown>) => void;
  }
}

/** Sends the event when Google Analytics is connected; a blocked or broken script never breaks the page. */
export function sendAnalyticsEvent({ name, params = {} }: AnalyticsEvent): void {
  if (typeof window === 'undefined') return;
  try {
    window.gtag?.('event', name, params);
  } catch {
    // Analytics is optional: the action of the buyer goes on.
  }
}
