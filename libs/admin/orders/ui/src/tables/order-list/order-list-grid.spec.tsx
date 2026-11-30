import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { OrderListGrid } from './order-list-grid';

import type { OrderSummary } from '@admin/orders/model';

const order = (
  orderId: number,
  syncStatus: string,
  sync: Partial<OrderSummary> = {},
): OrderSummary =>
  ({
    orderId,
    orderNumber: `KD-${orderId}`,
    counterpartyId: 'C-1',
    counterpartyName: 'ТОВ Кедр',
    createdAtUtc: '2026-10-20T10:00:00Z',
    lineCount: 1,
    totalAmount: 100,
    currency: 'UAH',
    checkoutId: null,
    syncStatus,
    syncError: null,
    syncAttempts: 0,
    syncLastAttemptAtUtc: null,
    syncNextAttemptAtUtc: null,
    adjustmentAmount: 0,
    siteOrderId: null,
    siteOrderNumber: null,
    ...sync,
  }) satisfies OrderSummary;

function renderGrid(overrides: Partial<Parameters<typeof OrderListGrid>[0]> = {}) {
  render(
    <OrderListGrid
      createdFrom=""
      createdTo=""
      error={false}
      hideCustomerColumn={false}
      hideSearch
      loading={false}
      mode="orders"
      onDateChange={vi.fn()}
      onPage={vi.fn()}
      onPageSize={vi.fn()}
      onRetry={vi.fn()}
      onSearch={vi.fn()}
      onSort={vi.fn()}
      onView={vi.fn()}
      page={1}
      pageSize={20}
      rowCount={3}
      rows={[
        order(1, 'Accepted', { syncAttempts: 1 }),
        order(2, 'BusinessError', { syncError: 'Клієнта не знайдено', syncAttempts: 1 }),
        order(3, 'Unknown'),
      ]}
      search=""
      sort="-createdAt"
      {...overrides}
    />,
  );
}

describe('OrderListGrid', () => {
  it('shows 1C sync status as a Ukrainian label without leaking unknown codes', () => {
    renderGrid();

    expect(screen.getByText('Прийнято в 1С')).toBeTruthy();
    expect(screen.getByText('Помилка обробки в 1С')).toBeTruthy();
    expect(screen.getByText('Невідомий стан')).toBeTruthy();
    expect(screen.queryByText('Unknown')).toBeNull();
  });

  it('explains only a problem order: its reason and attempts under the label', () => {
    renderGrid();

    expect(screen.getByText('Клієнта не знайдено · Спроб: 1')).toBeTruthy();
    expect(screen.queryAllByText(/Спроб/)).toHaveLength(1);
  });

  it('names the site order of an order made from one and opens it without opening the order', () => {
    const onOpenSiteOrder = vi.fn();
    const onView = vi.fn();
    const siteOrderId = '3f2b8c1e-7a4d-4e1b-9c2a-1d2e3f4a5b6c';
    renderGrid({
      onOpenSiteOrder,
      onView,
      rowCount: 2,
      rows: [
        order(1, 'Accepted', { siteOrderId, siteOrderNumber: '3F2B8C1E' }),
        order(2, 'Accepted'),
      ],
    });

    expect(screen.getByRole('columnheader', { name: 'З сайту' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Відкрити замовлення з сайту № 3F2B8C1E' }));
    expect(onOpenSiteOrder).toHaveBeenCalledWith(siteOrderId);
    expect(onView).not.toHaveBeenCalled();
    expect(screen.getAllByRole('button', { name: /Відкрити замовлення з сайту/ })).toHaveLength(1);
  });

  it('shows each amount and adjustment in the currency of its order', () => {
    renderGrid({
      rowCount: 2,
      rows: [
        order(1, 'Accepted', { totalAmount: 9324, adjustmentAmount: -160 }),
        order(2, 'Accepted', { totalAmount: 456.5, adjustmentAmount: -3.2, currency: 'USD' }),
      ],
    });

    expect(screen.getByText(/^9\s324,00\s₴$/)).toBeTruthy();
    expect(screen.getByText(/^456,50\s\$$/)).toBeTruthy();
    expect(screen.getByText(/^−3,20\s\$$/)).toBeTruthy();
  });

  it('shows a load error inside the table with a retry action', () => {
    const onRetry = vi.fn();
    renderGrid({ error: true, onRetry, rowCount: 0 });

    expect(screen.getByRole('alert').textContent).toContain('Не вдалося завантажити записи.');
    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
