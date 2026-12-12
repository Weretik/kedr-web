import { OrderCalculatorPage } from '@site/cart/feature';
import { buildOrderCalculatorMetadata } from '@site/cart/seo';
import { isLocale } from '@site/core/i18n';
import { withSiteSharePicture } from '@site/shared/seo-settings';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

type OrderCalculatorRouteProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: OrderCalculatorRouteProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return withSiteSharePicture(buildOrderCalculatorMetadata(locale));
}

export default async function Page({ params }: OrderCalculatorRouteProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <OrderCalculatorPage locale={locale} />;
}
