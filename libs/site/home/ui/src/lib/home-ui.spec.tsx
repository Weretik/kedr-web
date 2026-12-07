import { FALLBACK_COMPANY_CONTACTS } from '@site/core/config';
import { render, screen, within } from '@testing-library/react';

import { HomeHero } from './hero/home-hero';
import { getHomeDictionary } from './i18n/home-dictionary';
import { CatalogUnavailable } from './notice/catalog-unavailable';
import { WholesalePanel } from './wholesale/wholesale-panel';

describe('home UI', () => {
  it('renders the H1 and a search form to the search page', () => {
    render(<HomeHero locale="uk" dictionary={getHomeDictionary('uk')} searchAction="/uk/search" />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Дверна фурнітура оптом і в роздріб',
    );
    const form = screen.getByRole('search', { name: 'Пошук товару' });
    expect(form.getAttribute('action')).toBe('/uk/search');
    expect(form.getAttribute('method')).toBe('get');
    expect(within(form).getByRole('searchbox').getAttribute('name')).toBe('q');
  });

  it('lists wholesale benefits with the cooperation page and a call link', () => {
    render(
      <WholesalePanel
        locale="ru"
        dictionary={getHomeDictionary('ru')}
        contacts={{
          ...FALLBACK_COMPANY_CONTACTS,
          phone: { display: '(067) 111-22-33', e164: '+380671112233' },
        }}
      />,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByRole('link', { name: 'Стать партнером' }).getAttribute('href')).toBe(
      '/ru/wholesale',
    );
    expect(screen.getByRole('link', { name: /Позвонить/ }).getAttribute('href')).toBe(
      'tel:+380671112233',
    );
  });

  it('renders the unavailable notice with a catalog link', () => {
    render(
      <CatalogUnavailable text="Каталог не завантажився." href="/uk/catalog" label="Усі товари" />,
    );

    expect(screen.getByRole('status').textContent).toContain('Каталог не завантажився.');
    expect(screen.getByRole('link', { name: 'Усі товари' }).getAttribute('href')).toBe(
      '/uk/catalog',
    );
  });
});
