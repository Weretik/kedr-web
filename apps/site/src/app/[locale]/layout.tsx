import { CartHeaderAction, CartRuntime } from '@site/cart/feature';
import { getCatalogNavigation } from '@site/catalog/feature';
import { LOCALES, LOCALE_LANGUAGE_TAGS, isLocale } from '@site/core/i18n';
import {
  JsonLd,
  SiteAnalytics,
  buildOrganizationJsonLd,
  buildRootMetadata,
  buildVerificationMetadata,
} from '@site/core/seo';
import { SiteShell, ThemeProvider } from '@site/core/shell';
import { ContactClickTracker } from '@site/shared/analytics';
import { getCompanyContacts } from '@site/shared/company';
import { applySharePicture, getSiteSeoSettings } from '@site/shared/seo-settings';
import { notFound } from 'next/navigation';

import '../global.css';
import { jetBrainsMono, onest } from '../fonts';

import type { Metadata, Viewport } from 'next';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  // Verification codes and the link-preview picture of the admin «Налаштування SEO сайту».
  const settings = await getSiteSeoSettings();
  return {
    ...applySharePicture(buildRootMetadata(locale), settings.sharePicture),
    verification: buildVerificationMetadata(settings),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d0c' },
  ],
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [catalogNavigation, contacts, seoSettings] = await Promise.all([
    getCatalogNavigation(locale),
    getCompanyContacts(),
    getSiteSeoSettings(),
  ]);

  return (
    <html
      lang={LOCALE_LANGUAGE_TAGS[locale]}
      className={`${onest.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      {/* Browser extensions (Grammarly and similar) add attributes to <body> before React hydrates. */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <CartRuntime locale={locale}>
            <SiteShell
              locale={locale}
              contacts={contacts}
              catalogNavigation={catalogNavigation}
              cartAction={<CartHeaderAction locale={locale} />}
              compactCartAction={<CartHeaderAction locale={locale} compact />}
            >
              {children}
            </SiteShell>
          </CartRuntime>
        </ThemeProvider>
        <JsonLd data={buildOrganizationJsonLd(locale, contacts)} />
        <ContactClickTracker />
        <SiteAnalytics
          googleAnalyticsId={seoSettings.googleAnalyticsId}
          googleTagManagerId={seoSettings.googleTagManagerId}
        />
      </body>
    </html>
  );
}
