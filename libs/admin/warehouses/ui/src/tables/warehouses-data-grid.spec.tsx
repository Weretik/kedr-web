import { SectionAccessProvider } from '@admin/shared/access';
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { WarehousesDataGrid } from './warehouses-data-grid';

const main = {
  id: '000000003',
  name: 'Новый-Склад',
  description: 'Основний склад',
  productCount: 1612,
};
const grid = (change: object = {}, canEdit = true) => {
  const actions = { onView: vi.fn(), onEdit: vi.fn(), onRetry: vi.fn() };
  render(
    <SectionAccessProvider value={{ canEdit, canDelete: false, canEditSeo: false }}>
      <div style={{ width: 1200, height: 600 }}>
        <WarehousesDataGrid
          error={false}
          loading={false}
          rows={[main]}
          searching={false}
          {...actions}
          {...change}
        />
      </div>
    </SectionAccessProvider>,
  );
  return actions;
};

describe('WarehousesDataGrid', () => {
  it('opens a warehouse by the eye and by the pencil', () => {
    const { onView, onEdit } = grid();

    fireEvent.click(screen.getByRole('button', { name: 'Переглянути склад Новый-Склад' }));
    fireEvent.click(screen.getByRole('button', { name: 'Редагувати склад Новый-Склад' }));

    expect(onView).toHaveBeenCalledWith(main);
    expect(onEdit).toHaveBeenCalledWith(main);
  });

  it('hides the pencil from a role that only views', () => {
    grid({}, false);

    expect(screen.queryByRole('button', { name: /Редагувати/ })).toBeNull();
  });

  it('tells an empty search from a list 1C has not sent', () => {
    grid({ rows: [], searching: true });
    expect(screen.getByText('Складів за цим пошуком немає.')).toBeTruthy();
  });

  it('offers a retry after a failed load', () => {
    const { onRetry } = grid({ error: true });

    fireEvent.click(screen.getByRole('button', { name: 'Повторити' }));
    expect(onRetry).toHaveBeenCalled();
  });
});
