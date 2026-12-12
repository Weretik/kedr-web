import { localizedPath } from '@site/core/i18n';
import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import Link from 'next/link';

import { CopyrightYear } from './copyright-year';
import { MessengerLinks } from '../controls/messenger-links';
import { INFO_LINKS, LEGAL_LINKS, SHELL_PATHS } from '../navigation/site-navigation';

import type { ShellDictionary } from '../i18n/shell-dictionary';
import type { ShellLink } from '../navigation/catalog-navigation';
import type { CompanyContacts } from '@site/core/config';
import type { Locale } from '@site/core/i18n';

type FooterColumn = {
  title: string;
  links: { key: string; path: string; label: string; hash?: string }[];
};

/** Footer with catalog, company, and buyer links plus contacts; all links are crawlable. */
export function SiteFooter({
  locale,
  dictionary,
  contacts,
  categoryLinks,
}: {
  locale: Locale;
  dictionary: ShellDictionary;
  contacts: CompanyContacts;
  /** The same sections as the header: from the catalog tree, or the fixed fallback. */
  categoryLinks: readonly ShellLink[];
}) {
  const columns: FooterColumn[] = [
    {
      title: dictionary.catalog,
      links: [
        ...categoryLinks,
        {
          key: 'orderCalculator',
          path: SHELL_PATHS.orderCalculator,
          label: dictionary.orderCalculator,
        },
      ],
    },
    {
      title: dictionary.footerCompany,
      links: [
        ...INFO_LINKS.filter((link) =>
          ['aboutCompany', 'gallery', 'articles', 'contacts'].includes(link.key),
        ).map((link) => ({ ...link, label: dictionary.links[link.key] })),
        { key: 'wholesale', path: SHELL_PATHS.wholesale, label: dictionary.wholesale },
      ],
    },
    {
      title: dictionary.footerInfo,
      links: [
        ...INFO_LINKS.filter((link) =>
          ['deliveryAndPayment', 'returnsExchanges'].includes(link.key),
        ),
        ...LEGAL_LINKS,
      ].map((link) => ({ ...link, label: dictionary.links[link.key] })),
    },
  ];

  return (
    <footer className="mt-16 border-t border-border bg-muted/60">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-3 text-sm font-semibold">{column.title}</h2>
            <ul className="grid gap-2 text-sm text-muted-foreground">
              {column.links.map((link) => (
                <li key={link.key}>
                  <Link
                    href={{ pathname: localizedPath(locale, link.path), hash: link.hash }}
                    className="hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <address className="grid content-start gap-2 text-sm not-italic">
          <h2 className="mb-1 text-sm font-semibold">{dictionary.footerContacts}</h2>
          <a href={`tel:${contacts.phone.e164}`} className="flex items-center gap-2 font-semibold">
            <PhoneIcon className="size-4" strokeWidth={1.75} />
            {contacts.phone.display}
          </a>
          <a
            href={`mailto:${contacts.email}`}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <MailIcon className="size-4" strokeWidth={1.75} />
            {contacts.email}
          </a>
          <span className="flex items-center gap-2 text-muted-foreground">
            <MapPinIcon className="size-4" strokeWidth={1.75} />
            {dictionary.cityPrefix} {contacts.city[locale]}
          </span>
          <MessengerLinks dictionary={dictionary} links={contacts.links} />
        </address>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-4 text-xs text-muted-foreground lg:px-6">
          <p>
            © <CopyrightYear /> {dictionary.copyright}
          </p>
          <p className="opacity-70">
            {dictionary.developerCredit}{' '}
            <a
              href="https://tsiupin.dev"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 hover:text-foreground hover:underline"
            >
              tsiupin.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
