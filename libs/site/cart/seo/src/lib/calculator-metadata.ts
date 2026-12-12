import { siteConfig } from '@site/core/config';
import { buildRobotsMeta } from '@site/core/seo';

import type { Locale } from '@site/core/i18n';
import type { Metadata } from 'next';

export function buildCalculatorMetadata(
  locale: Locale,
  config: { indexingEnabled: boolean } = siteConfig,
): Metadata {
  return {
    title: locale === 'uk' ? 'Розрахунок замовлення' : 'Расчёт заказа',
    description:
      locale === 'uk'
        ? 'Розрахуйте вартість замовлення за артикулами Class Kedr.'
        : 'Рассчитайте стоимость заказа по артикулам Class Kedr.',
    robots: buildRobotsMeta(config, false),
  };
}
