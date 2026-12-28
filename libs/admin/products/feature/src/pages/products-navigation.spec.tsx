import { SectionAccessProvider } from '@admin/shared/access';
import { routerLinkComponents } from '@admin/shared/routing';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { fireEvent, render as renderUi, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductDetailsPage } from './product-details-page';
import { ProductsPage } from './products-page';

import type { ReactElement } from 'react';

const linkTheme = createTheme({ components: routerLinkComponents });
const render = (ui: ReactElement) =>
  renderUi(<ThemeProvider theme={linkTheme}>{ui}</ThemeProvider>);

const api = vi.hoisted(() => ({
  all: vi.fn(),
  missing: vi.fn(),
  details: vi.fn(),
  categories: vi.fn(),
  changeSlug: vi.fn(),
}));

vi.mock('@admin/products/data-access', () => ({
  useGetProductsListQuery: api.all,
  useGetMissingPhotoProductsQuery: api.missing,
  useGetAdminProductDetailsQuery: api.details,
  useGetAdminProductCategoriesQuery: api.categories,
  useChangeProductSlugMutation: () => [api.changeSlug, { isLoading: false }],
}));

vi.mock('../components/editing/product-media-section', () => ({
  ProductMediaSection: () => <p>Фото та схема</p>,
}));

vi.mock('../components/editing/product-site-visibility-section', () => ({
  ProductSiteVisibilitySection: () => <p>Показувати на сайті</p>,
}));

vi.mock('@admin/products/ui', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@admin/products/ui')>()),
  DeletedProductsDataGrid: () => <p>Видалені товари</p>,
  ProductsDataGrid: ({
    onBooleanFilterChange,
    onViewProduct,
    rows,
  }: {
    onBooleanFilterChange: (field: 'hasStock', value: boolean) => void;
    onViewProduct: (row: { productSlug: string }) => void;
    rows: { productSlug: string }[];
  }) => (
    <>
      <button onClick={() => onViewProduct(rows[0])}>Відкрити тестовий товар</button>
      <button onClick={() => onBooleanFilterChange('hasStock', false)}>Фільтр Залишок Немає</button>
    </>
  ),
}));

function Location() {
  const location = useLocation();
  return (
    <output data-testid="location">
      {location.pathname}
      {location.search}
    </output>
  );
}

describe('products navigation context', () => {
  beforeEach(() => {
    api.all.mockReset();
    api.missing.mockReset();
    api.details.mockReset();
    api.categories.mockReset();
    api.categories.mockReturnValue({ data: [], isFetching: false, isError: false });
    api.all.mockReturnValue({ data: { items: [], totalRecords: 0 }, refetch: vi.fn() });
    api.missing.mockReturnValue({
      data: { items: [{ id: 7, nameUk: 'Кабель', productSlug: 'cable' }], totalRecords: 1 },
      refetch: vi.fn(),
    });
    api.details.mockReturnValue({
      data: {
        id: 7,
        nameUk: 'Кабель',
        nameRu: 'Кабель',
        productSlug: 'cable',
        photo: '',
        scheme: '',
        stock: 2,
        categoryId: 3,
        categoryName: 'Електрика',
        quantityInPack: 1,
        price: 10,
        inStock: true,
        isSale: false,
        isNew: false,
        exportToSite: false,
        exportToSiteOneC: false,
        siteVisibility: 'asOneC',
        groupId: null,
      },
      refetch: vi.fn(),
    });
  });

  it('restores missing mode and page after details', async () => {
    render(
      <MemoryRouter initialEntries={['/catalog?mode=missing&missingPage=2&searchTerm=cable']}>
        <Location />
        <Routes>
          <Route element={<ProductsPage />} path="/catalog" />
          <Route element={<ProductDetailsPage />} path="/catalog/:productSlug" />
        </Routes>
      </MemoryRouter>,
    );
    expect(api.missing).toHaveBeenCalledWith(expect.objectContaining({ page: 2, pageSize: 20 }), {
      skip: false,
    });
    fireEvent.click(screen.getByRole('button', { name: 'Відкрити тестовий товар' }));
    expect(screen.getByTestId('location').textContent).toContain('/catalog/cable?mode=missing');
    fireEvent.click(screen.getByRole('link', { name: 'Назад до товарів' }));
    await waitFor(() =>
      expect(screen.getByRole('tab', { name: 'Без фото' }).getAttribute('aria-selected')).toBe(
        'true',
      ),
    );
    expect(screen.getByTestId('location').textContent).toContain('missingPage=2');
  });

  it('shows the header actions the app gives', () => {
    render(
      <MemoryRouter initialEntries={['/catalog']}>
        <Routes>
          <Route
            element={<ProductsPage listActions={<button>Завантажити роздрібні ціни</button>} />}
            path="/catalog"
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'Завантажити роздрібні ціни' })).toBeTruthy();
  });

  it('uses a separate server query when switching to missing photos', async () => {
    render(
      <MemoryRouter initialEntries={['/catalog?page=3&searchTerm=cable']}>
        <Routes>
          <Route element={<ProductsPage />} path="/catalog" />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Без фото' }));
    await waitFor(() =>
      expect(api.missing).toHaveBeenLastCalledWith(
        expect.objectContaining({ page: 1, pageSize: 20 }),
        { skip: false },
      ),
    );
  });

  it('uses the full list endpoint with exportToSite=true in the site tab', async () => {
    render(
      <MemoryRouter initialEntries={['/catalog?page=3&searchTerm=cable']}>
        <Routes>
          <Route element={<ProductsPage />} path="/catalog" />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'На сайті' }));
    await waitFor(() =>
      expect(api.all).toHaveBeenLastCalledWith(
        expect.objectContaining({ page: 1, exportToSite: true }),
        { skip: false },
      ),
    );
    expect(api.missing).toHaveBeenLastCalledWith(expect.anything(), { skip: true });
  });

  it('uses the missing-photo endpoint with exportToSite=true in the «На сайті без фото» tab', async () => {
    render(
      <MemoryRouter initialEntries={['/catalog?page=3&searchTerm=cable']}>
        <Routes>
          <Route element={<ProductsPage />} path="/catalog" />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'На сайті без фото' }));
    await waitFor(() =>
      expect(api.missing).toHaveBeenLastCalledWith(
        expect.objectContaining({ page: 1, exportToSite: true }),
        { skip: false },
      ),
    );
  });

  it('combines the stock and status filters with the missing-photo search and category and resets its page', async () => {
    render(
      <MemoryRouter
        initialEntries={[
          '/catalog?mode=missing&missingPage=3&missingSearchTerm=wire&missingCategoryId=7&missingIsSale=true',
        ]}
      >
        <Location />
        <Routes>
          <Route element={<ProductsPage />} path="/catalog" />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Фільтр Залишок Немає' }));
    await waitFor(() =>
      expect(api.missing).toHaveBeenLastCalledWith(
        expect.objectContaining({
          page: 1,
          searchTerm: 'wire',
          categoryId: 7,
          hasStock: false,
        }),
        { skip: false },
      ),
    );
    expect(api.missing).toHaveBeenLastCalledWith(expect.objectContaining({ isSale: true }), {
      skip: false,
    });
    expect(screen.getByTestId('location').textContent).toContain('missingHasStock=false');
    expect(screen.getByTestId('location').textContent).toContain('missingIsSale=true');
    expect(screen.getByTestId('location').textContent).not.toContain('missingPage=3');
  });

  it('edits photos for everyone, the address and «Показувати на сайті» with their rights (spec 002 SC-004)', () => {
    const renderDetails = (canEditSite: boolean) =>
      render(
        <SectionAccessProvider
          value={{ canEdit: true, canDelete: canEditSite, canEditSeo: canEditSite }}
        >
          <MemoryRouter initialEntries={['/catalog/cable']}>
            <Routes>
              <Route
                element={<ProductDetailsPage canEditSite={canEditSite} />}
                path="/catalog/:productSlug"
              />
            </Routes>
          </MemoryRouter>
        </SectionAccessProvider>,
      );

    const { unmount } = renderDetails(false);
    expect(screen.queryByText('Фото та схема')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Редагувати' }));
    let panel = screen.getByRole('dialog', { name: 'Редагування товару' });
    expect(within(panel).getByText('Фото та схема')).toBeTruthy();
    expect(within(panel).queryByRole('textbox', { name: /^Адреса/ })).toBeNull();
    expect(within(panel).queryByText('Показувати на сайті')).toBeNull();
    unmount();

    renderDetails(true);
    fireEvent.click(screen.getByRole('button', { name: 'Редагувати' }));
    panel = screen.getByRole('dialog', { name: 'Редагування товару' });
    expect(
      (within(panel).getByRole('textbox', { name: /^Адреса/ }) as HTMLInputElement).value,
    ).toBe('cable');
    expect(within(panel).getByText('Показувати на сайті')).toBeTruthy();
  });

  it('keeps the address out of the panel without the SEO right', () => {
    render(
      <SectionAccessProvider value={{ canEdit: true, canDelete: true, canEditSeo: false }}>
        <MemoryRouter initialEntries={['/catalog/cable']}>
          <Routes>
            <Route element={<ProductDetailsPage canEditSite />} path="/catalog/:productSlug" />
          </Routes>
        </MemoryRouter>
      </SectionAccessProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Редагувати' }));
    const panel = screen.getByRole('dialog', { name: 'Редагування товару' });
    expect(within(panel).getByText('Показувати на сайті')).toBeTruthy();
    expect(within(panel).queryByRole('textbox', { name: /^Адреса/ })).toBeNull();
  });

  it('shows the site model block the app gives for the product (site models spec 001 SC-011)', () => {
    const renderSiteModel = vi.fn((productId: number) => <p>Модель товару {productId}</p>);
    render(
      <MemoryRouter initialEntries={['/catalog/cable']}>
        <Routes>
          <Route
            element={<ProductDetailsPage renderSiteModel={renderSiteModel} />}
            path="/catalog/:productSlug"
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(renderSiteModel).toHaveBeenCalled();
    expect(screen.getByText(/^Модель товару \d+$/u)).toBeTruthy();
  });

  it('shows the stock block the app gives for the product (reports spec 003 SC-26)', () => {
    const renderStock = vi.fn((productId: number) => <p>Склад товару {productId}</p>);
    render(
      <MemoryRouter initialEntries={['/catalog/cable']}>
        <Routes>
          <Route
            element={
              <ProductDetailsPage
                renderStock={renderStock}
                renderStockAndPrices={(id) => <p>{`Ціни ${id}`}</p>}
              />
            }
            path="/catalog/:productSlug"
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(/^Ціни \d+$/u)).toBeTruthy();
    expect(screen.getByText(/^Склад товару \d+$/u)).toBeTruthy();
  });

  it('shows the missing-product state for the normalized 404 error', () => {
    api.details.mockReturnValue({
      error: { code: 'NotFound', status: 404 },
      isError: true,
      refetch: vi.fn(),
    });
    render(
      <MemoryRouter initialEntries={['/catalog/unknown']}>
        <Routes>
          <Route element={<ProductDetailsPage />} path="/catalog/:productSlug" />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Товар за цим посиланням не знайдено.')).toBeTruthy();
  });

  it('skips the request for an invalid product slug', () => {
    render(
      <MemoryRouter initialEntries={['/catalog/%20']}>
        <Routes>
          <Route element={<ProductDetailsPage />} path="/catalog/:productSlug" />
        </Routes>
      </MemoryRouter>,
    );
    expect(api.details).toHaveBeenCalledWith('', { skip: true });
    expect(screen.getByText('Товар за цим посиланням не знайдено.')).toBeTruthy();
  });

  it('keeps the storage link and hides a failed scheme', async () => {
    api.details.mockReturnValue({
      data: {
        id: 7,
        nameUk: 'Кабель',
        nameRu: 'Кабель RU',
        productSlug: 'cable',
        photo: 'https://images-kedr.cdn.express/products/7.jpg',
        scheme: 'https://images-kedr.cdn.express/schemes/7.jpg',
        stock: 2,
        categoryId: 3,
        categoryName: 'Електрика',
        quantityInPack: 1,
        price: 10,
        inStock: true,
        isSale: false,
        isNew: false,
        exportToSite: true,
        exportToSiteOneC: true,
        siteVisibility: 'asOneC',
        groupId: null,
      },
      refetch: vi.fn(),
    });
    render(
      <MemoryRouter initialEntries={['/catalog/cable']}>
        <Routes>
          <Route element={<ProductDetailsPage />} path="/catalog/:productSlug" />
        </Routes>
      </MemoryRouter>,
    );
    const photoHeading = screen.getByRole('heading', { name: 'Фото товару' });
    const infoHeading = screen.getByRole('heading', { name: 'Кабель' });
    const schemeHeading = screen.getByRole('heading', { name: 'Схема товару' });
    expect(
      photoHeading.compareDocumentPosition(infoHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      infoHeading.compareDocumentPosition(schemeHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Сховище фото' }).getAttribute('href')).toBe(
      'https://images-kedr.cdn.express/~/o/products',
    );
    expect(screen.queryByRole('link', { name: 'Відкрити JPG' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Відкрити на сайті' }).getAttribute('href')).toContain(
      '/uk/catalog/product/cable',
    );
    expect(screen.getByText('Наявність')).toBeTruthy();
    expect(screen.getByText('На сайті')).toBeTruthy();
    expect(screen.queryByText('Акція')).toBeNull();
    expect(screen.queryByText('Новинка')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Збільшити фото товару' }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    const schemeButton = screen.getByRole('button', { name: 'Збільшити схему товару' });
    fireEvent.error(schemeButton.querySelector('img')!);
    expect(screen.queryByRole('heading', { name: 'Схема товару' })).toBeNull();
  });

  it('shows the deleted tab and the address editor to administrators only', async () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/catalog?mode=deleted']}>
        <ProductsPage />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('tab', { name: 'Видалені' })).toBeNull();
    expect(screen.queryByText('Видалені товари')).toBeNull();
    unmount();

    render(
      <MemoryRouter initialEntries={['/catalog?mode=deleted']}>
        <ProductsPage canSeeDeleted />
      </MemoryRouter>,
    );
    expect(screen.getByRole('tab', { name: 'Видалені' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(screen.getByText('Видалені товари')).toBeTruthy();
  });

  it('moves to the new address after an administrator changes it in the panel', async () => {
    api.changeSlug.mockReturnValue({
      unwrap: () => Promise.resolve({ id: 7, slug: 'kabel', previousSlug: 'cable' }),
    });
    render(
      <MemoryRouter initialEntries={['/catalog/cable']}>
        <Location />
        <Routes>
          <Route element={<ProductDetailsPage canEditSite />} path="/catalog/:productSlug" />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('/uk/product/cable')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Редагувати' }));
    fireEvent.click(screen.getByRole('button', { name: 'Згенерувати з назви' }));

    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('/catalog/kabel'));
    expect(api.changeSlug).toHaveBeenCalledWith({ id: 7, input: { regenerate: true } });
  });
});
