import { priceLine } from '@admin/orders/model';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';

import { OrderLineEditor } from './order-line-editor';

import type { CatalogLineInfo, CustomerPrice, OrderInputLine } from '@admin/orders/model';

const catalogLines: CatalogLineInfo[] = [
  { productId: 'P1', productName: 'Ручка', unitPrice: 10, stock: 40 },
  { productId: 'P2', productName: 'Петля', unitPrice: 96.5, stock: 18 },
  { productId: 'P3', productName: 'Циліндр', unitPrice: 500, stock: 64 },
];
const catalog = new Map(catalogLines.map((item) => [item.productId, item]));

function Editor({
  initial,
  customerPrices,
  hasCustomer = true,
}: {
  initial: OrderInputLine[];
  customerPrices?: Record<string, CustomerPrice>;
  hasCustomer?: boolean;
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
    expect(screen.getByRole('columnheader', { name: 'Залишок' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Знижка/Націнка за шт.' })).toBeTruthy();
    expect(screen.getByText(/Оберіть клієнта/)).toBeTruthy();
    expect(screen.queryByText(/Гривня/)).toBeNull();
  });

  it('groups a mixed set by currency with a total per group', () => {
    render(
      <Editor
        customerPrices={{
          P1: { unitPrice: 485, currency: 'UAH' },
          P2: { unitPrice: 96.5, currency: 'UAH' },
          P3: { unitPrice: 12.5, currency: 'USD' },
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

  it('marks only a quantity above the stock', () => {
    render(
      <Editor
        customerPrices={{ P2: { unitPrice: 96.5, currency: 'UAH' } }}
        initial={[{ productId: 'P2', quantity: 24 }]}
      />,
    );

    expect(screen.getByText('Є 18 шт., у замовленні 24')).toBeTruthy();
  });

  it('takes the adjustment in the line currency and keeps a dollar price at 1 $ or more', () => {
    render(
      <Editor
        customerPrices={{ P3: { unitPrice: 18.9, currency: 'USD' } }}
        initial={[{ productId: 'P3', quantity: 1 }]}
      />,
    );

    const field = screen.getByLabelText('Знижка або націнка за штуку, товар P3');
    expect(screen.getByText('$/шт.')).toBeTruthy();
    fireEvent.change(field, { target: { value: '-18,4' } });

    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText(/Найбільша знижка — 17,90\s\$/)).toBeTruthy();
  });

  it('rejects an amount with more than two decimals in the words of the currency', () => {
    render(
      <Editor
        customerPrices={{ P1: { unitPrice: 100, currency: 'UAH' } }}
        initial={[{ productId: 'P1', quantity: 1 }]}
      />,
    );

    fireEvent.change(screen.getByLabelText('Знижка або націнка за штуку, товар P1'), {
      target: { value: '-1,555' },
    });

    expect(screen.getByText('Вкажіть суму в гривнях, до двох знаків після коми.')).toBeTruthy();
  });

  it('puts a product without a customer price in its own group first', () => {
    render(
      <Editor
        customerPrices={{
          P1: { unitPrice: 485, currency: 'UAH' },
          P2: { unitPrice: null, currency: null },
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
});
