import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { OverboughtTable } from './overbought-table';
import { PurchaseCards } from './purchase-cards';
import { ToOrderTable } from './to-order-table';
import { UnderboughtTable } from './underbought-table';

const amount = (count: number) => ({ count, quantity: count * 10, dollars: count * 100 });
const product = { code: '7319', name: 'Циліндр GWK 70 (шт.)', group: 'KEDR Циліндри' };

describe('PurchaseCards', () => {
  it('chooses the tab by its card', () => {
    const onSelect = vi.fn();
    render(
      <PurchaseCards
        kind="over"
        onSelect={onSelect}
        totals={{ over: amount(3), under: amount(2), toOrder: amount(1) }}
      />,
    );
    fireEvent.click(screen.getByText('Не докупили'));
    expect(onSelect).toHaveBeenCalledWith('under');
  });
});

describe('OverboughtTable', () => {
  it('shows the extra stock and the next batch limit', () => {
    render(
      <OverboughtTable
        rows={[
          {
            ...product,
            month: '2026-10-01',
            incoming: 400,
            averageBefore: 20,
            endStock: 410,
            coverMonths: 20.5,
            extraQuantity: 350,
            extraDollars: 4200,
            nextBatchMax: 60,
          },
        ]}
      />,
    );
    expect(screen.getByText('Циліндр GWK 70')).toBeTruthy();
    expect(screen.getByText('7319 · Циліндри')).toBeTruthy();
    expect(screen.getByText('20,5 міс')).toBeTruthy();
    expect(screen.getByText(/наступна партія ≤ 60/)).toBeTruthy();
  });
});

describe('UnderboughtTable', () => {
  it('blinks the zero months and names the minimum to keep', () => {
    render(
      <UnderboughtTable
        months={['2026-01-01', '2026-02-01', '2026-03-01']}
        rangeLabel="січ – лис"
        rows={[
          {
            ...product,
            zeroMonths: ['2026-04-01'],
            endStocks: [5, 0],
            average: 12,
            median: 12,
            lostQuantity: 30,
            lostDollars: 300,
            keepMinimum: 24,
          },
        ]}
      />,
    );
    expect(screen.getByText('кві')).toBeTruthy();
    expect(screen.getByText(/тримати мінімум 24/)).toBeTruthy();
    expect(screen.getByText('місяць закінчився з нулем')).toBeTruthy();
    expect(screen.getByText('лют 2026: 0 шт на кінець місяця, склад закінчився')).toBeTruthy();
  });
});

describe('ToOrderTable', () => {
  it('marks a product bought to order', () => {
    render(
      <ToOrderTable
        rows={[
          {
            ...product,
            outgoing: [1, 0, 2],
            outgoingTotal: 3,
            activeMonths: 2,
            storedMonths: 3,
            dollars: 90,
          },
        ]}
        year={2026}
      />,
    );
    expect(screen.getByText('прихід = розхід')).toBeTruthy();
  });
});
