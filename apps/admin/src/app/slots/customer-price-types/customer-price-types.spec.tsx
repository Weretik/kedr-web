import { useGetCustomerByIdQuery } from '@admin/clients/data-access';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { CustomerPriceTypes } from './customer-price-types';

vi.mock('@admin/clients/data-access', () => ({ useGetCustomerByIdQuery: vi.fn() }));

const rule = (categoryId: number, categoryName: string, priceTypeName: string) => ({
  categoryId,
  categoryName,
  priceTypeId: categoryId,
  priceTypeName,
  priceTypeCurrency: priceTypeName.includes('$') ? ('USD' as const) : ('UAH' as const),
});
const customer = (rules: ReturnType<typeof rule>[]) => ({
  counterpartyId: 'C1',
  name: 'METALDVER',
  phone: null,
  email: 'm@example.com',
  defaultPriceTypeId: 1,
  defaultPriceTypeName: '*ОПТ $',
  defaultPriceTypeCurrency: 'USD' as const,
  categoryPriceTypes: rules,
});
const answer = (change: object) =>
  vi
    .mocked(useGetCustomerByIdQuery)
    .mockReturnValue({ refetch: vi.fn(), ...change } as unknown as ReturnType<
      typeof useGetCustomerByIdQuery
    >);
const renderBlock = (byCategory: Record<number, number> = {}) =>
  render(
    <MemoryRouter>
      <CustomerPriceTypes counterpartyId="C1" usage={{ defaultCount: 2, byCategory }} />
    </MemoryRouter>,
  );
const plain = (text: string | null) => (text ?? '').replace(/[  ]/g, ' ');

describe('CustomerPriceTypes', () => {
  it('shows the default type and the rules with their currency and the lines they priced', () => {
    answer({ data: customer([rule(10, 'Завіси', 'МЕЛКИЙ ОПТ ГРН')]) });

    renderBlock({ 10: 1 });

    const items = screen.getAllByRole('listitem').map((item) => plain(item.textContent));
    expect(items).toEqual([
      'За замовчуванням →*ОПТ $$ USD· 2 позиції у замовленні',
      'Завіси →МЕЛКИЙ ОПТ ГРН₴ UAH· 1 позиція у замовленні',
    ]);
    expect(screen.getByRole('link', { name: 'Картка клієнта ↗' }).getAttribute('href')).toBe(
      '/customers/C1',
    );
  });

  it('folds the unused rules of a customer with more than four', () => {
    answer({
      data: customer([
        rule(1, 'А', 'ОПТ ГРН'),
        rule(2, 'Б', 'ОПТ ГРН'),
        rule(3, 'В', 'ОПТ ГРН'),
        rule(4, 'Г', 'ОПТ ГРН'),
        rule(5, 'Д', 'РОЗНИЦА $'),
      ]),
    });
    renderBlock({ 5: 1 });

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Ще 4 правила клієнта' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
  });

  it('says the default type covers everything when there are no rules', () => {
    answer({ data: customer([]) });
    renderBlock();
    expect(screen.getByText('Для всіх категорій діє тип за замовчуванням.')).toBeTruthy();
  });

  it('offers a retry when the customer cannot be read', () => {
    const refetch = vi.fn();
    answer({ isError: true, refetch });
    renderBlock();

    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(refetch).toHaveBeenCalled();
  });
});
