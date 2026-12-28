import { SectionAccessProvider } from '@admin/shared/access';
import {
  useGetWarehousesQuery,
  useSetWarehouseDescriptionMutation,
} from '@admin/warehouses/data-access';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { WarehousesPage } from './warehouses-page';

vi.mock('@admin/warehouses/data-access', () => ({
  useGetWarehousesQuery: vi.fn(),
  useSetWarehouseDescriptionMutation: vi.fn(),
}));

const setDescription = vi.fn();
const items = [
  { id: '000000003', name: 'Новый-Склад', description: 'Основний', productCount: 612 },
  { id: '000000004', name: 'Склад Космос', description: null, productCount: 0 },
];
const page = (canEdit = true) =>
  render(
    <SectionAccessProvider value={{ canEdit, canDelete: false, canEditSeo: false }}>
      <WarehousesPage canEdit={canEdit} />
    </SectionAccessProvider>,
  );
const editMain = (text: string) => {
  fireEvent.click(screen.getByRole('button', { name: 'Редагувати склад Новый-Склад' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Опис' }), { target: { value: text } });
};

describe('WarehousesPage', () => {
  beforeEach(() => {
    setDescription.mockReset();
    vi.mocked(useGetWarehousesQuery).mockReturnValue({
      data: { syncedAt: '2026-12-28T11:00:00Z', items },
      isError: false,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetWarehousesQuery>);
    vi.mocked(useSetWarehouseDescriptionMutation).mockReturnValue([
      setDescription,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useSetWarehouseDescriptionMutation>);
  });

  it('saves our description of a 1C warehouse', async () => {
    setDescription.mockReturnValue({ unwrap: () => Promise.resolve(null) });
    page();

    editMain('Відвантаження до 16:00');
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() =>
      expect(screen.getByText('Опис складу «Новый-Склад» збережено.')).toBeTruthy(),
    );
    expect(setDescription).toHaveBeenCalledWith({
      warehouseId: '000000003',
      description: 'Відвантаження до 16:00',
    });
  });

  it('keeps the panel open with the reason when the warehouse is gone from 1C', async () => {
    setDescription.mockReturnValue({ unwrap: () => Promise.reject({ status: 404 }) });
    page();

    editMain('Новий опис');
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() =>
      expect(screen.getByText('Цього складу вже немає в 1С. Оновіть список.')).toBeTruthy(),
    );
    expect(screen.getByRole('dialog', { name: 'Редагування складу' })).toBeTruthy();
  });

  it('does not save an unchanged or too long description', () => {
    page();

    editMain('Основний ');
    const save = screen.getByRole('button', { name: 'Зберегти' }) as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    fireEvent.change(screen.getByRole('textbox', { name: 'Опис' }), {
      target: { value: 'а'.repeat(501) },
    });
    expect(save.disabled).toBe(true);
  });

  it('finds a warehouse by its description', () => {
    page();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Пошук складу' }), {
      target: { value: 'основний' },
    });

    expect(screen.getByText('Новый-Склад')).toBeTruthy();
    expect(screen.queryByText('Склад Космос')).toBeNull();
  });

  it('lets a role without the right only look', () => {
    page(false);

    fireEvent.click(screen.getByRole('button', { name: 'Переглянути склад Новый-Склад' }));
    expect(screen.getByRole('dialog', { name: 'Склад' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Редагувати/ })).toBeNull();
  });
});
