import {
  useGetPriceTypesQuery,
  useSetPriceTypeCurrencyMutation,
} from '@admin/price-types/data-access';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { PriceTypesPage } from './price-types-page';

vi.mock('@admin/price-types/data-access', () => ({
  useGetPriceTypesQuery: vi.fn(),
  useSetPriceTypeCurrencyMutation: vi.fn(),
}));

const rows = [
  { id: 4, name: 'МЕЛКИЙ ОПТ $', currency: 'UAH' as const },
  { id: 11, name: 'РОЗНИЦА', currency: 'UAH' as const },
];
const setCurrency = vi.fn();

describe('PriceTypesPage', () => {
  beforeEach(() => {
    setCurrency.mockReset();
    vi.mocked(useGetPriceTypesQuery).mockReturnValue({
      data: rows,
      isError: false,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetPriceTypesQuery>);
    vi.mocked(useSetPriceTypeCurrencyMutation).mockReturnValue([
      setCurrency,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useSetPriceTypeCurrencyMutation>);
  });

  it('changes the currency of a price type in the right panel and says so', async () => {
    setCurrency.mockReturnValue({
      unwrap: () => Promise.resolve({ ...rows[0], currency: 'USD' }),
    });
    render(<PriceTypesPage canEdit />);

    fireEvent.click(screen.getByRole('button', { name: 'Переглянути тип ціни МЕЛКИЙ ОПТ $' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Тип ціни' })).getByRole('button', {
        name: 'Редагувати',
      }),
    );
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Валюта' }));
    fireEvent.click(screen.getByRole('option', { name: '$ Долар (USD)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() =>
      expect(screen.getByText('Валюту типу ціни «МЕЛКИЙ ОПТ $» змінено на USD.')).toBeTruthy(),
    );
    expect(setCurrency).toHaveBeenCalledWith({ priceTypeId: 4, currency: 'USD' });
    expect(setCurrency).toHaveBeenCalledTimes(1);
  });

  it('keeps the panel open with the server reason when the retail type must stay in hryvnias', async () => {
    setCurrency.mockReturnValue({
      unwrap: () =>
        Promise.reject({
          status: 409,
          code: 'Unknown',
          message: 'Роздрібний тип ціни сайту має бути в гривнях.',
        }),
    });
    render(<PriceTypesPage canEdit />);

    fireEvent.click(screen.getByRole('button', { name: 'Редагувати тип ціни РОЗНИЦА' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Валюта' }));
    fireEvent.click(screen.getByRole('option', { name: '$ Долар (USD)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() =>
      expect(screen.getByText('Роздрібний тип ціни сайту має бути в гривнях.')).toBeTruthy(),
    );
    expect(screen.getByRole('dialog', { name: 'Редагування типу ціни' })).toBeTruthy();
  });

  it('lets a role without the right only look', () => {
    render(<PriceTypesPage canEdit={false} />);

    expect(screen.queryByRole('button', { name: /Редагувати/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Переглянути тип ціни РОЗНИЦА' }));
    expect(screen.queryByRole('button', { name: 'Редагувати' })).toBeNull();
  });

  it('shows a load error with a retry', () => {
    vi.mocked(useGetPriceTypesQuery).mockReturnValue({
      data: undefined,
      isError: true,
      isLoading: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetPriceTypesQuery>);
    render(<PriceTypesPage canEdit />);

    expect(screen.getByText('Не вдалося завантажити типи цін.')).toBeTruthy();
  });
});
