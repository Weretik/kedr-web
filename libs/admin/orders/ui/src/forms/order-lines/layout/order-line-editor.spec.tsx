import { priceLine } from '@admin/orders/model';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';

import { OrderLineEditor } from './order-line-editor';

import type {
  CatalogLineInfo,
  CustomerPrice,
  OrderInputLine,
  OrderWarehouseStock,
} from '@admin/orders/model';

const catalogLines: CatalogLineInfo[] = [
  { productId: 'P1', productName: 'Ручка', unitPrice: 10, stock: 40 },
  { productId: 'P2', productName: 'Петля', unitPrice: 96.5, stock: 18 },
  { productId: 'P3', productName: 'Циліндр', unitPrice: 500, stock: 64 },
];
const price = (
  unitPrice: number | null,
  currency: 'UAH' | 'USD' | null,
  type: [number, string, number | null] | null = null,
): CustomerPrice => ({
  unitPrice,
  currency,
  priceTypeId: type?.[0] ?? null,
  priceTypeName: type?.[1] ?? null,
  priceTypeRuleCategoryId: type?.[2] ?? null,
});
const catalog = new Map(catalogLines.map((item) => [item.productId, item]));

function Editor({
  initial,
  customerPrices,
  hasCustomer = true,
  warehouseStock,
}: {
  initial: OrderInputLine[];
  customerPrices?: Record<string, CustomerPrice>;
  hasCustomer?: boolean;
  warehouseStock?: OrderWarehouseStock;
}) {
  const [lines, setLines] = useState(initial);
  const pricing = lines.map((line) =>
    priceLine(line, { quote: null, customerPrices, hasCustomer, catalog }),
  );
  return (
    <OrderLineEditor
      hasCustomer={hasCustomer}
      lines={lines}
      onChange={setLines}
      pricing={pricing}
      warehouseStock={warehouseStock}
    />
  );
}
const plain = (value: string | null) => (value ?? '').replace(/[  ]/g, ' ');

describe('OrderLineEditor', () => {
  it('changes the quantity with the buttons and recalculates the line', () => {
    render(<Editor hasCustomer={false} initial={[{ productId: 'P1', quantity: 1 }]} />);

    expect(screen.getByText('Ручка')).toBeTruthy();
    const decrease = screen.getByRole('button', { name: 'Зменшити кількість товару P1' });
    expect((decrease as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Збільшити кількість товару P1' }));

    expect((screen.getByDisplayValue('2') as HTMLInputElement).value).toBe('2');
    expect(screen.getByText(/^20,00\s₴$/)).toBeTruthy();
    expect((decrease as HTMLButtonElement).disabled).toBe(false);
  });

  it('labels retail prices until a customer is chosen, without currency groups', () => {
    render(<Editor hasCustomer={false} initial={[{ productId: 'P1', quantity: 1 }]} />);

    expect(screen.getByRole('columnheader', { name: 'Ціна (роздріб)' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Кількість' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: '± за шт.' })).toBeTruthy();
    expect(screen.getByText(/Оберіть клієнта/)).toBeTruthy();
    expect(screen.queryByText(/Гривня/)).toBeNull();
  });

  it('groups a mixed set by currency with a total per group', () => {
    render(
      <Editor
        customerPrices={{
          P1: price(485, 'UAH'),
          P2: price(96.5, 'UAH'),
          P3: price(12.5, 'USD'),
        }}
        initial={[
          { productId: 'P3', quantity: 20 },
          { productId: 'P1', quantity: 12 },
          { productId: 'P2', quantity: 2 },
        ]}
      />,
    );

    const rows = screen.getAllByRole('row').map((row) => plain(row.textContent));
    expect(rows[1]).toMatch(/^₴ Гривня · 2 позиції6 013,00 ₴$/);
    expect(rows[2]).toMatch(/^Ручка/);
    expect(rows[4]).toMatch(/^\$ Долар · 1 позиція250,00 \$$/);
    expect(rows[5]).toMatch(/^Циліндр/);
  });

  it('writes a quantity above the stock in its own row under the line', () => {
    render(
      <Editor
        customerPrices={{ P2: price(96.5, 'UAH') }}
        initial={[{ productId: 'P2', quantity: 24 }]}
      />,
    );

    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(3);
    expect(plain(rows[2].textContent)).toBe('Кількість. Є 18 шт., у замовленні 24');
    expect(screen.getByText('є 18')).toBeTruthy();
  });

  it('takes the adjustment in the line currency and keeps a dollar price at 1 $ or more', () => {
    render(
      <Editor
        customerPrices={{ P3: price(18.9, 'USD') }}
        initial={[{ productId: 'P3', quantity: 1 }]}
      />,
    );

    const field = screen.getByLabelText('Знижка або націнка за штуку, товар P3');
    expect(screen.getByText('$')).toBeTruthy();
    fireEvent.change(field, { target: { value: '-18,4' } });

    expect(field.getAttribute('aria-invalid')).toBe('true');
    const message = screen.getByText(/Найбільша знижка — 17,90\s\$/);
    expect(message.closest('td')?.getAttribute('colspan')).toBe('6');
    expect(field.getAttribute('aria-describedby')).toBe('order-line-errors-P3');
  });

  it('rejects an amount with more than two decimals in the words of the currency', () => {
    render(
      <Editor
        customerPrices={{ P1: price(100, 'UAH') }}
        initial={[{ productId: 'P1', quantity: 1 }]}
      />,
    );

    const field = screen.getByLabelText('Знижка або націнка за штуку, товар P1');
    fireEvent.change(field, { target: { value: '-1,555' } });

    const message = screen.getByText('Вкажіть суму в гривнях, до двох знаків після коми.');
    expect(message.closest('td')?.getAttribute('colspan')).toBe('6');
    fireEvent.change(field, { target: { value: '-1,55' } });
    expect(screen.queryByText(/Вкажіть суму/)).toBeNull();
  });

  it('puts a product without a customer price in its own group first', () => {
    render(
      <Editor
        customerPrices={{
          P1: price(485, 'UAH'),
          P2: price(null, null),
        }}
        initial={[
          { productId: 'P1', quantity: 1 },
          { productId: 'P2', quantity: 1 },
        ]}
      />,
    );

    const rows = screen.getAllByRole('row');
    expect(plain(rows[1].textContent)).toBe('Без ціни · 1 позиція');
    expect(within(rows[2]).getByText('Немає ціни')).toBeTruthy();
  });

  it('shows only the code under the name, plus the price type when a category rule chose it', () => {
    render(
      <Editor
        customerPrices={{
          P1: price(12.5, 'USD', [4, '*ОПТ $', null]),
          P2: price(96.5, 'USD', [12, 'РОЗНИЦА $', 7]),
        }}
        initial={[
          { productId: 'P1', quantity: 1 },
          { productId: 'P2', quantity: 1 },
        ]}
      />,
    );

    expect(plain(screen.getByText(/Код P1/).textContent)).toBe('Код P1');
    expect(plain(screen.getByText(/Код P2/).textContent)).toBe('Код P2 · РОЗНИЦА $');
    expect(screen.getByText('є 40')).toBeTruthy();
  });

  it('names the price types of a group and the type a product has no price in', () => {
    render(
      <Editor
        customerPrices={{
          P1: price(485, 'UAH', [2, 'ОПТ ГРН', 7]),
          P2: price(null, null, [4, '*ОПТ $', null]),
        }}
        initial={[
          { productId: 'P1', quantity: 1 },
          { productId: 'P2', quantity: 1 },
        ]}
      />,
    );

    const rows = screen.getAllByRole('row').map((row) => plain(row.textContent));
    expect(rows[1]).toBe('Без ціни · 1 позиція · немає ціни в *ОПТ $');
    expect(rows[3]).toMatch(/^₴ Гривня · 1 позиція · ОПТ ГРН485,00 ₴$/);
  });

  it('shows under a product where it is, and nothing under a product without stock', () => {
    render(
      <Editor
        hasCustomer={false}
        initial={[
          { productId: 'P1', quantity: 1 },
          { productId: 'P2', quantity: 1 },
        ]}
        warehouseStock={{
          syncedAt: '2026-12-28T11:00:00Z',
          failed: false,
          byProduct: new Map([
            [
              'P1',
              [
                { id: '3', name: 'Новый-Склад', quantity: 30 },
                { id: '4', name: 'Склад Космос', quantity: 10 },
              ],
            ],
          ]),
        }}
      />,
    );

    const [list, ...others] = screen.getAllByRole('list', { name: 'Залишок по складах' });
    expect(others).toEqual([]);
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Новый-Склад 30', 'Склад Космос 10']);
    expect(screen.getByText(/^Залишки з 1С: /)).toBeTruthy();
  });

  it('says that the stock by warehouse did not load, and keeps the order usable', () => {
    render(
      <Editor
        hasCustomer={false}
        initial={[{ productId: 'P1', quantity: 1 }]}
        warehouseStock={{ syncedAt: null, failed: true, byProduct: new Map() }}
      />,
    );

    expect(screen.getByText('Залишки по складах не завантажились')).toBeTruthy();
    expect(screen.getByText('Ручка')).toBeTruthy();
  });

  it('shows cards instead of the table below 900 px', () => {
    const matchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query.includes('max-width'),
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
    try {
      render(<Editor hasCustomer={false} initial={[{ productId: 'P1', quantity: 2 }]} />);

      expect(screen.queryByRole('table')).toBeNull();
      const card = screen.getByRole('listitem');
      expect(within(card).getByText('Ручка')).toBeTruthy();
      expect(within(card).getByText('Ціна (роздріб)')).toBeTruthy();
      expect(within(card).getByText(/^20,00\s₴$/)).toBeTruthy();
    } finally {
      window.matchMedia = matchMedia;
    }
  });
});
