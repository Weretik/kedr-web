import { downloadProductExport } from '@admin/products/data-access';
import { SectionAccessProvider } from '@admin/shared/access';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProductExportButton } from './product-export-button';
import { saveProductExport } from '../../model/product-export-file';

import type { ProductCategoryOption } from '@admin/products/model';

vi.mock('@admin/products/data-access', () => ({ downloadProductExport: vi.fn() }));
vi.mock('../../model/product-export-file', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../model/product-export-file')>()),
  saveProductExport: vi.fn(),
}));

const option = (
  id: number,
  parentId: number | null,
  nameUk: string,
  productCount: number,
): ProductCategoryOption => ({
  id,
  parentId,
  nameUk,
  pathUk: nameUk,
  depth: 0,
  hasChildren: false,
  productCount,
});

const categories = [
  option(1, null, 'Фурнітура', 300),
  option(2, 1, 'Завіси', 212),
  option(3, 1, 'Замки', 88),
];

const openPanel = (categoryId?: number) => {
  render(
    // A role that may only view «Товари» can still download.
    <SectionAccessProvider value={{ canEdit: false, canDelete: false, canEditSeo: false }}>
      <ProductExportButton
        categoriesQuery={{ data: categories, isError: false, isLoading: false }}
        categoryId={categoryId}
      />
    </SectionAccessProvider>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Експорт в Excel' }));
};
const downloadButton = () =>
  screen.getByRole('button', { name: 'Завантажити Excel' }) as HTMLButtonElement;

afterEach(() => vi.clearAllMocks());

describe('ProductExportButton', () => {
  it('downloads every product by default, also for a view-only role', async () => {
    const file = new Blob(['x']);
    vi.mocked(downloadProductExport).mockResolvedValue(file);
    openPanel();

    expect(screen.getByText('У файлі буде 300 товарів')).toBeTruthy();
    fireEvent.click(downloadButton());

    await waitFor(() =>
      expect(saveProductExport).toHaveBeenCalledWith(
        file,
        expect.stringMatching(/^kedr-tovary-.*\.xlsx$/),
      ),
    );
    expect(downloadProductExport).toHaveBeenCalledWith([]);
  });

  it('sends the ticked categories and needs at least one', async () => {
    vi.mocked(downloadProductExport).mockResolvedValue(new Blob());
    openPanel();

    fireEvent.click(screen.getByRole('radio', { name: 'Вибрані категорії' }));
    expect(downloadButton().disabled).toBe(true);
    fireEvent.click(screen.getByText('Завіси'));
    expect(screen.getByText('У файлі буде 212 товарів')).toBeTruthy();
    fireEvent.click(downloadButton());

    await waitFor(() => expect(downloadProductExport).toHaveBeenCalledWith([2]));
  });

  it('opens with the category of the list ticked', () => {
    openPanel(3);

    expect(screen.getByText('Вибрано: Замки')).toBeTruthy();
    expect(screen.getByText('У файлі буде 88 товарів')).toBeTruthy();
  });

  it('keeps the choice while searching', () => {
    openPanel(3);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Пошук категорії' }), {
      target: { value: 'завіс' },
    });

    expect(screen.queryByText('Замки')).toBeNull();
    expect(screen.getByText('Вибрано: Замки')).toBeTruthy();
  });

  it('shows the error in the panel', async () => {
    vi.mocked(downloadProductExport).mockRejectedValue({ status: 500 });
    openPanel();

    fireEvent.click(downloadButton());

    expect(await screen.findByText('Не вдалося завантажити файл. Спробуйте ще раз.')).toBeTruthy();
    expect(saveProductExport).not.toHaveBeenCalled();
  });
});
