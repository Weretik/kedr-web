import { useGetAllAdminProductsQuery } from '@admin/products/data-access';
import { renderHook } from '@testing-library/react';
import { vi } from 'vitest';

import { useCustomerPrices } from './use-customer-prices';
import { useLinePricing } from './use-line-pricing';

vi.mock('@admin/products/data-access', () => ({ useGetAllAdminProductsQuery: vi.fn() }));
vi.mock('./use-customer-prices', () => ({ useCustomerPrices: vi.fn() }));

describe('useLinePricing', () => {
  beforeEach(() => {
    vi.mocked(useGetAllAdminProductsQuery).mockReturnValue({
      data: [
        { id: 7, nameUk: 'Петля', nameRu: 'Петля', price: 96.5, stock: 18, categoryName: 'Завіси' },
      ],
      isError: false,
    } as unknown as ReturnType<typeof useGetAllAdminProductsQuery>);
  });

  it('prices lines by the customer price, currency and type, with the catalog name, category and stock', () => {
    vi.mocked(useCustomerPrices).mockReturnValue({
      '7': {
        unitPrice: 12.5,
        currency: 'USD',
        priceTypeId: 4,
        priceTypeName: '*ОПТ $',
        priceTypeRuleCategoryId: null,
      },
    });
    const lines = [{ productId: '7', quantity: 2 }];

    const { result } = renderHook(() =>
      useLinePricing({ customerId: 'C1', lines, quote: null, previewQuote: null }),
    );

    expect(result.current.pricing[0]).toMatchObject({
      productName: 'Петля',
      categoryName: 'Завіси',
      priceType: { id: 4, name: '*ОПТ $', ruleCategoryId: null },
      stock: 18,
      unitPrice: 12.5,
      lineAmount: 25,
      currency: 'USD',
    });
    expect(result.current.catalogFailed).toBe(false);
  });

  it('shows retail prices in hryvnias without a customer', () => {
    vi.mocked(useCustomerPrices).mockReturnValue(undefined);
    const lines = [{ productId: '7', quantity: 1 }];

    const { result } = renderHook(() =>
      useLinePricing({ customerId: '', lines, quote: null, previewQuote: null }),
    );

    expect(result.current.pricing[0]).toMatchObject({
      unitPrice: 96.5,
      currency: 'UAH',
      retail: true,
    });
  });
});
