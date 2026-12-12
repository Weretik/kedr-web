import { buildPageMetadata } from '@site/core/seo';

import type { SiteConfig } from '@site/core/config';
import type { Locale } from '@site/core/i18n';
import type { Metadata } from 'next';

export const ORDER_CALCULATOR_PATH = '/order-calculator';

const CALCULATOR_SEO_TEXT: Record<Locale, { title: string; description: string }> = {
  uk: {
    title: 'Калькулятор замовлення дверної фурнітури',
    description:
      'Порахуйте замовлення фурнітури за списком: вставте артикули й кількість, побачите ціни й суму в гривнях і надішліть менеджеру. Опт і роздріб, Харків.',
  },
  ru: {
    title: 'Калькулятор заказа дверной фурнитуры',
    description:
      'Посчитайте заказ фурнитуры по списку: вставьте артикулы и количество, увидите цены и сумму в гривнах и отправьте менеджеру. Опт и розница, Харьков.',
  },
};

/** Indexable calculator page: self canonical, both languages; the root layout adds the brand to the title. */
export function buildOrderCalculatorMetadata(locale: Locale, config?: SiteConfig): Metadata {
  return buildPageMetadata(
    { locale, path: ORDER_CALCULATOR_PATH, ...CALCULATOR_SEO_TEXT[locale] },
    config,
  );
}
