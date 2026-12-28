import {
  useCreateWorkspaceDraftMutation,
  useCreateWorkspaceOrderMutation,
} from '@admin/orders/data-access';
import { useGetAllAdminProductsQuery } from '@admin/products/data-access';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import dayjs from 'dayjs';
import { MemoryRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NewOrderPage } from './new-order-page';
import { useOrderQuote } from '../hooks/pricing/use-order-quote';
import { clearCurrentOrder, useCurrentOrderSet } from '../state/current-order-set';

import type { OrderQuote } from '@admin/orders/model';

vi.mock('@admin/orders/data-access', () => ({
  useCreateWorkspaceOrderMutation: vi.fn(),
  useCreateWorkspaceDraftMutation: vi.fn(),
  getOrderSubmissionConflict: (cause: { conflict?: { code: string; quote?: unknown } }) =>
    cause.conflict?.code === 'quote_changed'
      ? { type: 'quote-changed', quote: cause.conflict.quote }
      : null,
}));
vi.mock('../hooks/pricing/use-order-quote', () => ({ useOrderQuote: vi.fn() }));
vi.mock('../hooks/pricing/use-customer-prices', () => ({ useCustomerPrices: () => undefined }));
vi.mock('@admin/products/data-access', () => ({ useGetAllAdminProductsQuery: vi.fn() }));
vi.mock('../state/current-order-set', () => ({
  useCurrentOrderSet: vi.fn(),
  setCurrentOrderLines: vi.fn(),
  clearCurrentOrder: vi.fn(),
  acceptExternalOrderSet: vi.fn(),
  keepCurrentOrderSet: vi.fn(),
}));
vi.mock('../state/current-order-customer', () => ({
  getCurrentOrderCustomer: vi.fn(() => ''),
  setCurrentOrderCustomer: vi.fn(),
}));
vi.mock('@admin/orders/ui', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@admin/orders/ui')>()),
  OrderLineEditor: () => <div>Товари</div>,
}));
const line = {
  productId: '7',
  productName: 'Товар',
  quantity: 1,
  unitPrice: 10,
  lineAmount: 10,
  baseUnitPrice: 10,
  priceAdjustment: 0,
  currency: 'UAH' as const,
  priceTypeId: 2,
  priceTypeName: 'ОПТ ГРН',
  priceTypeRuleCategoryId: 10,
};
const first: OrderQuote = {
  counterpartyId: 'C1',
  lines: [line],
  totals: [{ currency: 'UAH', amount: 10, adjustmentAmount: 0 }],
  quoteFingerprint: 'old',
};
const second: OrderQuote = {
  ...first,
  lines: [{ ...line, unitPrice: 12, lineAmount: 12 }],
  totals: [{ currency: 'UAH', amount: 12, adjustmentAmount: 0 }],
  quoteFingerprint: 'new',
};
const mixed: OrderQuote = {
  ...first,
  lines: [line, { ...line, productId: '8', currency: 'USD', lineAmount: 456.5 }],
  totals: [
    { currency: 'UAH', amount: 10, adjustmentAmount: 0 },
    { currency: 'USD', amount: 456.5, adjustmentAmount: 0 },
  ],
};
const created = (orders: Array<[number, string, 'UAH' | 'USD']>) => ({
  unwrap: () =>
    Promise.resolve({
      checkoutId: '0193a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b',
      orders: orders.map(([orderId, orderNumber, currency]) => ({
        orderId,
        orderNumber,
        currency,
        totalAmount: 1,
        syncStatus: 'Pending',
      })),
    }),
});
const create = vi.fn();
const quoted = (quote: OrderQuote) =>
  vi.mocked(useOrderQuote).mockReturnValue({
    key: 'C1:7',
    quote,
    previewQuote: null,
    loading: false,
    error: false,
    errorMessage: undefined,
  });
function OrderPage() {
  const { state } = useLocation();
  return (
    <div>
      Замовлення {useParams().id}: {(state as { notice?: string } | null)?.notice}
    </div>
  );
}
const renderPage = (entry = '/orders/new?customerId=C1') =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route
          path="orders/new"
          element={
            <NewOrderPage
              CustomerPicker={({ value }) => <div>Клієнт {value}</div>}
              useWarehouseStock={() => ({ syncedAt: null, failed: false, byProduct: new Map() })}
              CustomerPriceTypes={({ counterpartyId, usage }) => (
                <div>
                  Типи цін {counterpartyId}: {JSON.stringify(usage)}
                </div>
              )}
            />
          }
        />
        <Route path="orders/drafts/:id" element={<div>Чернетку збережено</div>} />
        <Route path="orders/:id" element={<OrderPage />} />
      </Routes>
    </MemoryRouter>,
  );
const plain = (text: string | null | undefined) => (text ?? '').replace(/[  ]/g, ' ');

describe('checkout', () => {
  beforeEach(() => {
    vi.mocked(clearCurrentOrder).mockReset();
    vi.mocked(useCurrentOrderSet).mockReturnValue({
      lines: [{ productId: '7', quantity: 1 }],
      warning: null,
    });
    quoted(first);
    vi.mocked(useGetAllAdminProductsQuery).mockReturnValue({
      data: [],
      isError: false,
    } as unknown as ReturnType<typeof useGetAllAdminProductsQuery>);
    vi.mocked(useCreateWorkspaceOrderMutation).mockReturnValue([
      create,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCreateWorkspaceOrderMutation>);
    vi.mocked(useCreateWorkspaceDraftMutation).mockReturnValue([
      vi.fn(),
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCreateWorkspaceDraftMutation>);
    create.mockReset();
  });
  it('requires a second confirmation with the recalculated price after 409', async () => {
    create.mockReturnValueOnce({
      unwrap: () =>
        Promise.reject({ status: 409, conflict: { code: 'quote_changed', quote: second } }),
    });
    create.mockReturnValueOnce(created([[123, 'SO-123', 'UAH']]));
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Оформити замовлення' }));
    expect(plain(screen.getByText(/Підтверджена сума/).textContent)).toBe(
      'Підтверджена сума: 10,00 ₴',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Відправити' }));
    await waitFor(() => expect(screen.getByText(/Ціна змінилася/)).toBeTruthy());
    expect(create).toHaveBeenCalledTimes(1);
    expect(clearCurrentOrder).not.toHaveBeenCalled();
    // The closing dialog still hides the page from the accessibility tree.
    fireEvent.click(screen.getByText('Оформити замовлення', { selector: 'button' }));
    expect(plain(screen.getByText(/Підтверджена сума/).textContent)).toContain('12,00 ₴');
    fireEvent.click(screen.getByRole('button', { name: 'Відправити' }));
    await waitFor(() => expect(create).toHaveBeenCalledTimes(2));
    expect(create.mock.calls[0][0].quoteFingerprint).toBe('old');
    expect(create.mock.calls[1][0].quoteFingerprint).toBe('new');
    await waitFor(() =>
      expect(screen.getByText('Замовлення 123: Замовлення SO-123 оформлено.')).toBeTruthy(),
    );
  });
  it('creates two orders from a mixed set with one request and opens the first', async () => {
    quoted(mixed);
    vi.mocked(useCurrentOrderSet).mockReturnValue({
      lines: [
        { productId: '7', quantity: 1 },
        { productId: '8', quantity: 1 },
      ],
      warning: null,
    });
    create.mockReturnValueOnce(
      created([
        [20, 'SO-20', 'UAH'],
        [21, 'SO-21', 'USD'],
      ]),
    );
    renderPage();
    expect(
      screen.getByText('2 замовлення в 1С — окремо у гривнях і в доларах. Суми не додаються.'),
    ).toBeTruthy();
    fireEvent.change(screen.getByRole('textbox', { name: 'Коментар до замовлень' }), {
      target: { value: 'Нова пошта' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Оформити 2 замовлення' }));
    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toContain('Буде створено 2 замовлення');
    expect(plain(dialog.textContent)).toContain('У гривнях · 1 позиція10,00 ₴');
    expect(plain(dialog.textContent)).toContain('У доларах · 1 позиція456,50 $');
    fireEvent.click(screen.getByRole('button', { name: 'Відправити' }));
    await waitFor(() =>
      expect(
        screen.getByText(
          'Замовлення 20: Оформлено 2 замовлення: SO-20 у гривнях і SO-21 у доларах.',
        ),
      ).toBeTruthy(),
    );
    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0][0]).toMatchObject({ comment: 'Нова пошта' });
  });
  it('sends the chosen delivery date, and no date when none was chosen', async () => {
    create.mockReturnValue(created([[30, 'SO-30', 'UAH']]));
    const day = dayjs().add(2, 'day');
    const { unmount } = renderPage();
    await userEvent.click(screen.getByRole('spinbutton', { name: 'День' }));
    await userEvent.keyboard(day.format('DDMMYYYY'));
    fireEvent.click(screen.getByRole('button', { name: 'Оформити замовлення' }));
    fireEvent.click(screen.getByRole('button', { name: 'Відправити' }));
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1));
    expect(create.mock.calls[0][0].deliveryDate).toBe(day.format('YYYY-MM-DD'));
    unmount();

    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Оформити замовлення' }));
    fireEvent.click(screen.getByRole('button', { name: 'Відправити' }));
    await waitFor(() => expect(create).toHaveBeenCalledTimes(2));
    expect(create.mock.calls[1][0].deliveryDate).toBeUndefined();
  });
  it('shows the customer price types with the lines each rule priced, and a highlighted catalog button', async () => {
    renderPage();

    expect(
      await screen.findByText('Типи цін C1: {"defaultCount":0,"byCategory":{"10":1}}'),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Додати з каталогу' }).className).toMatch(
      /MuiButton-contained/,
    );
  });
  it('says why the order cannot be sent without a customer', () => {
    renderPage('/orders/new');
    expect(screen.queryByText(/Типи цін/)).toBeNull();
    expect(screen.getByText('Оформлення недоступне: Оберіть клієнта.')).toBeTruthy();
    expect(
      (screen.getByRole('button', { name: 'Оформити замовлення' }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });
  it('saves the current lines as a named draft', async () => {
    const save = vi.fn().mockReturnValue({ unwrap: () => Promise.resolve({ draftId: 55 }) });
    vi.mocked(useCreateWorkspaceDraftMutation).mockReturnValue([
      save,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCreateWorkspaceDraftMutation>);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти як чернетку' }));
    const saveButton = screen.getByRole('button', { name: 'Зберегти' });
    expect((saveButton as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByRole('textbox', { name: 'Назва чернетки' }), {
      target: { value: 'Повторне замовлення' },
    });
    expect((saveButton as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Скасувати' }));
    expect(save).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('Зберегти як чернетку', { selector: 'button' }));
    expect(
      (screen.getByRole('textbox', { name: 'Назва чернетки' }) as HTMLInputElement).value,
    ).toBe('Повторне замовлення');
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));
    await waitFor(() =>
      expect(save).toHaveBeenCalledWith(
        expect.objectContaining({
          input: {
            title: 'Повторне замовлення',
            note: null,
            counterpartyId: 'C1',
            lines: [{ productId: '7', quantity: 1 }],
          },
        }),
      ),
    );
    await waitFor(() => expect(screen.getByText('Чернетку збережено')).toBeTruthy());
  });
});
