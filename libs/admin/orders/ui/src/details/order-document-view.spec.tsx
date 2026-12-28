import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { OrderDocumentView } from './order-document-view';

import type { PricedLine } from '@admin/orders/model';

const plain = (value: string | null | undefined) => (value ?? '').replace(/[  ]/g, ' ');
const line = (change: Partial<PricedLine>): PricedLine => ({
  productId: 'P1',
  productName: 'Кава',
  quantity: 2,
  unitPrice: 24,
  lineAmount: 48,
  priceAdjustment: 0,
  currency: 'UAH',
  ...change,
});

describe('OrderDocumentView', () => {
  it('groups customer and document data in labelled sections and the total', () => {
    render(
      <OrderDocumentView
        counterpartyId="C-1"
        customerName="ТОВ Кедр"
        date="2026-10-20T10:00:00Z"
        deliveryDate="2026-10-25"
        lines={[line({})]}
        note="Терміново"
        reference="KD-1"
        totals={[{ currency: 'UAH', amount: 48, adjustmentAmount: 0 }]}
      />,
    );

    expect(screen.getByRole('region', { name: 'ТОВ Кедр' }).textContent).toContain('C-1');
    const document = screen.getByRole('region', { name: 'KD-1' });
    expect(document.textContent).toContain('Терміново');
    expect(document.textContent).toMatch(/Дата доставки25 жовт/);
    expect(plain(screen.getByRole('region', { name: 'Товари' }).textContent)).toMatch(
      /Разом48,00 ₴/,
    );
    expect(screen.queryByText('У гривнях')).toBeNull();
  });

  it('shows the per-unit adjustment column and the total adjustment only when a line has one', () => {
    render(
      <OrderDocumentView
        counterpartyId="C-1"
        customerName="ТОВ Кедр"
        date="2026-10-20T10:00:00Z"
        lines={[line({ quantity: 3, unitPrice: 50, lineAmount: 150, priceAdjustment: -50 })]}
        reference="KD-1"
        totals={[{ currency: 'UAH', amount: 150, adjustmentAmount: -150 }]}
      />,
    );

    expect(screen.getByRole('columnheader', { name: 'Знижка/Націнка за шт.' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Товари' }).textContent).toMatch(/Знижка: −150,00/);
  });

  it('shows a mixed draft in currency sections with a total for each currency', () => {
    render(
      <OrderDocumentView
        counterpartyId="C-1"
        customerName="ТОВ Кедр"
        date="2026-10-20T10:00:00Z"
        lines={[
          line({
            productId: 'P2',
            productName: 'Циліндр',
            currency: 'USD',
            unitPrice: 12.5,
            lineAmount: 250,
            quantity: 20,
          }),
          line({}),
        ]}
        reference="Поділля — грудень"
        totals={[
          { currency: 'UAH', amount: 48, adjustmentAmount: 0 },
          { currency: 'USD', amount: 250, adjustmentAmount: 0 },
        ]}
      />,
    );

    const rows = screen.getAllByRole('row').map((row) => plain(row.textContent));
    expect(rows[1]).toBe('₴ Гривня · 1 позиція48,00 ₴');
    expect(rows[3]).toBe('$ Долар · 1 позиція250,00 $');
    const section = plain(screen.getByRole('region', { name: 'Товари' }).textContent);
    expect(section).toContain('У гривнях · 1 позиція48,00 ₴');
    expect(section).toContain('У доларах · 1 позиція250,00 $');
  });

  it('links the other order of the same checkout', () => {
    render(
      <OrderDocumentView
        counterpartyId="C-1"
        customerName="ТОВ Кедр"
        date="2026-10-20T10:00:00Z"
        linkedOrders={[{ orderId: 13, orderNumber: 'SO-13', currency: 'USD' }]}
        lines={[line({})]}
        reference="SO-12"
        totals={[{ currency: 'UAH', amount: 48, adjustmentAmount: 0 }]}
      />,
    );

    const link = screen.getByRole('link', { name: 'SO-13 · у доларах' });
    expect(link.getAttribute('href')).toBe('/orders/13');
  });
});
