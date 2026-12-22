const MAP_HOSTS = ['maps.app.goo.gl', 'maps.google.com'];

function linkEvent(href: string): string | null {
  if (href.startsWith('tel:')) return 'click_phone';
  if (href.startsWith('mailto:')) return 'click_email';
  if (href.startsWith('viber:')) return 'click_viber';
  if (!href.startsWith('https://')) return null;
  const { hostname, pathname } = new URL(href);
  if (hostname === 't.me') return pathname.startsWith('/share') ? null : 'click_telegram';
  if (MAP_HOSTS.includes(hostname)) return 'click_map';
  return hostname.endsWith('google.com') && pathname.startsWith('/maps') ? 'click_map' : null;
}

/**
 * The contact event of a click: the name a button declares in `data-analytics-event`, else the kind of the
 * link. A click on a hidden phone number only opens it and is counted there as `show_phone`.
 */
export function contactClickEvent(target: Element): string | null {
  if (target.closest('[data-phone-masked]')) return null;
  const declared = target.closest<HTMLElement>('[data-analytics-event]');
  if (declared) return declared.dataset['analyticsEvent'] ?? null;
  const href = target.closest('a[href]')?.getAttribute('href');
  return href ? linkEvent(href) : null;
}
