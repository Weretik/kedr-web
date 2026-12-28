import type { Warehouse } from '../entities/warehouse';

/** Warehouses whose name, code, or description contains the search text. */
export function filterWarehouses(warehouses: readonly Warehouse[], search: string): Warehouse[] {
  const needle = search.trim().toLocaleLowerCase('uk-UA');
  return warehouses.filter(({ id, name, description }) =>
    [id, name, description ?? ''].some((text) => text.toLocaleLowerCase('uk-UA').includes(needle)),
  );
}
