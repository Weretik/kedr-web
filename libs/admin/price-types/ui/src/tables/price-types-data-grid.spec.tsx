import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { PriceTypesDataGrid } from './price-types-data-grid';

import type { PriceType } from '@admin/price-types/model';

const rows: PriceType[] = [
  { id: 1, name: '*ОПТ $', currency: 'USD' },
  { id: 2, name: 'ОПТ', currency: 'UAH' },
];

describe('PriceTypesDataGrid', () => {
  it('lists each price type with its currency and opens the panel from the row', () => {
    const onView = vi.fn();
    const onEdit = vi.fn();
    render(
      <PriceTypesDataGrid
        error={false}
        loading={false}
        onEdit={onEdit}
        onRetry={vi.fn()}
        onView={onView}
        rows={rows}
      />,
    );

    expect(screen.getByText('$ USD')).toBeTruthy();
    expect(screen.getByText('₴ UAH')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Переглянути тип ціни ОПТ' }));
    expect(onView).toHaveBeenCalledWith(rows[1]);
    fireEvent.click(screen.getByRole('button', { name: 'Редагувати тип ціни *ОПТ $' }));
    expect(onEdit).toHaveBeenCalledWith(rows[0]);
    expect(screen.queryByRole('checkbox')).toBeNull();
  });

  it('shows no pencil to a role that may not edit', () => {
    render(
      <PriceTypesDataGrid
        error={false}
        loading={false}
        onRetry={vi.fn()}
        onView={vi.fn()}
        rows={rows}
      />,
    );

    expect(screen.queryByRole('button', { name: /Редагувати/ })).toBeNull();
  });

  it('shows a load error inside the table with a retry', () => {
    const onRetry = vi.fn();
    render(
      <PriceTypesDataGrid error loading={false} onRetry={onRetry} onView={vi.fn()} rows={[]} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
