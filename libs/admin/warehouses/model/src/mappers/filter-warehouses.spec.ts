import { filterWarehouses } from './filter-warehouses';

const warehouses = [
  { id: '000000003', name: 'Новый-Склад', description: 'Основний склад', productCount: 612 },
  { id: '000000007', name: 'Магазин', description: null, productCount: 0 },
];

describe('filterWarehouses', () => {
  it('finds a warehouse by name, code, and our description, in any letter case', () => {
    expect(filterWarehouses(warehouses, ' магаз ').map(({ id }) => id)).toEqual(['000000007']);
    expect(filterWarehouses(warehouses, '0003').map(({ id }) => id)).toEqual(['000000003']);
    expect(filterWarehouses(warehouses, 'ОСНОВНИЙ').map(({ id }) => id)).toEqual(['000000003']);
  });

  it('keeps every warehouse without a search', () => {
    expect(filterWarehouses(warehouses, ' ')).toHaveLength(2);
  });
});
