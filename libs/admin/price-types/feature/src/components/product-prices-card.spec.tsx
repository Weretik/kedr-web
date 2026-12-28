import { useGetProductPricesQuery } from '@admin/price-types/data-access';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ProductPricesCard } from './product-prices-card';

vi.mock('@admin/price-types/data-access', () => ({ useGetProductPricesQuery: vi.fn() }));

const answer = (change: object) =>
  vi.mocked(useGetProductPricesQuery).mockReturnValue({
    isError: false,
    isLoading: false,
    refetch: vi.fn(),
    ...change,
  } as unknown as ReturnType<typeof useGetProductPricesQuery>);

describe('ProductPricesCard', () => {
  it('shows every price type of the product', () => {
    answer({
      data: [
        {
          priceTypeId: 1,
          priceTypeName: '*ОПТ $',
          amount: 7.2,
          currency: 'USD',
          isSitePrice: false,
        },
      ],
    });
    render(<ProductPricesCard productId={57} />);

    expect(useGetProductPricesQuery).toHaveBeenCalledWith(57);
    expect(screen.getByText('*ОПТ $')).toBeTruthy();
  });

  it('says when 1C has no price', () => {
    answer({ data: [] });
    render(<ProductPricesCard productId={57} />);

    expect(screen.getByText('Цін на цей товар з 1С немає.')).toBeTruthy();
  });

  it('offers a retry after a failed load', () => {
    const refetch = vi.fn();
    answer({ isError: true, refetch });
    render(<ProductPricesCard productId={57} />);

    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });
});
