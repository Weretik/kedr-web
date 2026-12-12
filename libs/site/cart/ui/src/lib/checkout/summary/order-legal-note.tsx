import { localizedPath } from '@site/core/i18n';
import Link from 'next/link';

import { getCartCopy } from '../../i18n/cart-copy';

import type { Locale } from '@site/core/i18n';

const linkClass =
  'underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

/** «Sending the order you accept the offer and the privacy policy», shared by checkout and the calculator. */
export function OrderLegalNote({ locale, className }: { locale: Locale; className?: string }) {
  const copy = getCartCopy(locale);
  return (
    <p className={className ?? 'mt-3 text-xs leading-relaxed text-muted-foreground'}>
      {copy.legalStart}{' '}
      <Link href={localizedPath(locale, '/public-offer')} className={linkClass}>
        {copy.offer}
      </Link>{' '}
      {copy.legalAnd}{' '}
      <Link href={localizedPath(locale, '/privacy-policy')} className={linkClass}>
        {copy.privacy}
      </Link>
      .
    </p>
  );
}
