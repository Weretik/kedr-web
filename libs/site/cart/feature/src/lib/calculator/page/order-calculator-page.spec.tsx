import { renderToStaticMarkup } from 'react-dom/server';

import { OrderCalculatorPage } from './order-calculator-page';
import { ORDER_CALCULATOR_SITEMAP_PAGES } from './order-calculator-sitemap';

vi.mock('server-only', () => ({}));
vi.mock('@site/shared/company', () => ({
  getCompanyContacts: vi.fn(async () => ({
    phone: { display: '068 713 5049', e164: '+380687135049' },
  })),
}));
vi.mock('@site/cart/data-access', () => ({
  createQuickOrder: vi.fn(),
  lookupCalculatorCatalog: vi.fn(),
  searchCalculatorCatalog: vi.fn(),
}));

describe.each([
  { locale: 'uk' as const, title: 'Калькулятор замовлення', crumb: 'Калькулятор замовлення' },
  { locale: 'ru' as const, title: 'Калькулятор заказа', crumb: 'Калькулятор заказа' },
])('order calculator page: $locale', ({ locale, title, crumb }) => {
  it('serves the heading, how-to and a neutral sheet before hydration', async () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(await OrderCalculatorPage({ locale }));

    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(container.querySelector('h1')?.textContent).toBe(title);
    expect(container.querySelector('[data-calculator]')).not.toBeNull();
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(container.querySelector('main')).toBeNull();
    expect([...container.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toContain(
      `/${locale}/catalog`,
    );
  });

  it('adds one breadcrumb graph ending at the calculator', async () => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(await OrderCalculatorPage({ locale }));
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);
    expect(JSON.parse(scripts[0]!.textContent ?? '{}').itemListElement[1].name).toBe(crumb);
  });
});

it('lists the calculator in the sitemap', () => {
  expect(ORDER_CALCULATOR_SITEMAP_PAGES).toEqual([{ path: '/order-calculator' }]);
});
