import { CalculatorPage } from '@site/cart/feature';
import { buildCalculatorMetadata } from '@site/cart/seo';
import { isLocale } from '@site/core/i18n';
import { withSiteSharePicture } from '@site/shared/seo-settings';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

type CalculatorRouteProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: CalculatorRouteProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return withSiteSharePicture(buildCalculatorMetadata(locale));
}

export default async function Page({ params }: CalculatorRouteProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CalculatorPage locale={locale} />;
}
