import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProductsDataGrid } from '../grid/products-data-grid';

import type { GridFilterModel } from '@mui/x-data-grid';

describe('ProductsGridToolbar category tree', () => {
  it('expands and collapses branches without selecting them, then selects a parent by its text', async () => {
    const onCategoryChange = vi.fn();
    render(
      <ProductsDataGrid
        booleanFilters={{}}
        categories={[
          {
            id: 5513,
            parentId: null,
            nameUk: 'Фурнітура',
            pathUk: 'Фурнітура',
            depth: 0,
            hasChildren: true,
            productCount: 0,
          },
          {
            id: 900001,
            parentId: 5513,
            nameUk: 'Завіси',
            pathUk: 'Фурнітура Завіси',
            depth: 1,
            hasChildren: true,
            productCount: 0,
          },
          {
            id: 1707,
            parentId: 900001,
            nameUk: 'Накладні (метелик)',
            pathUk: 'Фурнітура Завіси Накладні (метелик)',
            depth: 2,
            hasChildren: false,
            productCount: 0,
          },
        ]}
        filterModel={{ items: [] }}
        loading={false}
        onBooleanFilterChange={() => undefined}
        onStatusFilterChange={() => undefined}
        onCategoryChange={onCategoryChange}
        onFilterChange={() => undefined}
        onPageChange={() => undefined}
        onPageSizeChange={() => undefined}
        onRetry={() => undefined}
        onSortChange={() => undefined}
        onViewProduct={() => undefined}
        page={0}
        pageSize={20}
        rowCount={0}
        rows={[]}
        sort="id-asc"
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Категорія' }));
    expect(await screen.findByRole('option', { name: 'Рівень 1: Фурнітура' })).toBeTruthy();
    expect(screen.queryByRole('option', { name: 'Рівень 2: Завіси' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Розгорнути категорію Фурнітура' }));
    expect(screen.getByRole('option', { name: 'Рівень 2: Завіси' })).toBeTruthy();
    expect(onCategoryChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Розгорнути категорію Завіси' }));
    expect(screen.getByRole('option', { name: 'Рівень 3: Накладні (метелик)' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Згорнути категорію Фурнітура' }));
    expect(screen.queryByRole('option', { name: 'Рівень 2: Завіси' })).toBeNull();
    expect(screen.queryByRole('option', { name: 'Рівень 3: Накладні (метелик)' })).toBeNull();
    expect(onCategoryChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('option', { name: 'Рівень 1: Фурнітура' }));
    expect(onCategoryChange).toHaveBeenCalledWith(5513);
  }, 10000);

  it('shows nested Ukrainian names without IDs and selects a leaf', async () => {
    const onCategoryChange = vi.fn();
    render(
      <ProductsDataGrid
        booleanFilters={{}}
        categories={[
          {
            id: 5513,
            parentId: null,
            nameUk: 'Фурнітура',
            pathUk: 'Фурнітура',
            depth: 0,
            hasChildren: true,
            productCount: 0,
          },
          {
            id: 900001,
            parentId: 5513,
            nameUk: 'Завіси',
            pathUk: 'Фурнітура Завіси',
            depth: 1,
            hasChildren: true,
            productCount: 0,
          },
          {
            id: 1707,
            parentId: 900001,
            nameUk: 'Накладні (метелик)',
            pathUk: 'Фурнітура Завіси Накладні (метелик)',
            depth: 2,
            hasChildren: false,
            productCount: 0,
          },
        ]}
        filterModel={{ items: [] }}
        loading={false}
        onBooleanFilterChange={() => undefined}
        onStatusFilterChange={() => undefined}
        onCategoryChange={onCategoryChange}
        onFilterChange={() => undefined}
        onPageChange={() => undefined}
        onPageSizeChange={() => undefined}
        onRetry={() => undefined}
        onSortChange={() => undefined}
        onViewProduct={() => undefined}
        page={0}
        pageSize={20}
        rowCount={0}
        rows={[]}
        sort="id-asc"
      />,
    );

    fireEvent.change(screen.getByRole('combobox', { name: 'Категорія' }), {
      target: { value: 'Накладні' },
    });
    expect(await screen.findByRole('option', { name: 'Рівень 1: Фурнітура' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Рівень 2: Завіси' })).toBeTruthy();
    const option = await screen.findByRole('option', { name: 'Рівень 3: Накладні (метелик)' });
    expect(option.textContent).toBe('Накладні (метелик)');
    fireEvent.click(option);
    expect(onCategoryChange).toHaveBeenCalledWith(1707);
  });
});

describe('ProductsGridToolbar search', () => {
  const renderGrid = (onFilterChange: (model: GridFilterModel) => void) =>
    render(
      <ProductsDataGrid
        booleanFilters={{}}
        categories={[]}
        filterModel={{ items: [] }}
        loading={false}
        onBooleanFilterChange={() => undefined}
        onStatusFilterChange={() => undefined}
        onFilterChange={onFilterChange}
        onPageChange={() => undefined}
        onPageSizeChange={() => undefined}
        onRetry={() => undefined}
        onSortChange={() => undefined}
        onViewProduct={() => undefined}
        page={0}
        pageSize={20}
        rowCount={0}
        rows={[]}
        sort="id-asc"
      />,
    );

  afterEach(() => {
    vi.useRealTimers();
  });

  it('waits for a pause in typing before searching, and Enter searches at once', () => {
    vi.useFakeTimers();
    const onFilterChange = vi.fn();
    renderGrid(onFilterChange);
    const input = screen.getByRole('textbox', { name: 'Пошук товарів' });

    fireEvent.change(input, { target: { value: 'ф' } });
    act(() => vi.advanceTimersByTime(200));
    fireEvent.change(input, { target: { value: 'фу' } });
    act(() => vi.advanceTimersByTime(300));
    expect(onFilterChange).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(200));
    expect(onFilterChange).toHaveBeenCalledTimes(1);
    expect(onFilterChange.mock.calls[0][0].quickFilterValues).toEqual(['фу']);

    fireEvent.change(input, { target: { value: 'завіс' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onFilterChange).toHaveBeenCalledTimes(2);
    expect(onFilterChange.mock.calls[1][0].quickFilterValues).toEqual(['завіс']);
  });
});
