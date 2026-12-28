import {
  mapProductWarehouseStocks,
  mapWarehouseList,
  toSetDescriptionBody,
} from './warehouse.mapper';

describe('warehouse mappers', () => {
  it('keeps the warehouses in the server order with our descriptions', () => {
    const list = {
      syncedAt: '2026-12-28T04:30:00Z',
      items: [
        { id: '000000003', name: 'Новый-Склад', description: 'Основний', productCount: 612 },
        { id: '000000007', name: 'Магазин', description: null, productCount: 0 },
      ],
    };
    expect(mapWarehouseList(list)).toEqual(list);
  });

  it('accepts stock that 1C never sent and refuses a broken quantity', () => {
    expect(mapProductWarehouseStocks({ syncedAt: null, items: [] })).toEqual({
      syncedAt: null,
      items: [],
    });
    const broken = { warehouseId: '1', warehouseName: 'Магазин', quantity: 'багато' };
    expect(() =>
      mapProductWarehouseStocks({
        syncedAt: null,
        items: [{ productId: 1, warehouses: [broken] }],
      }),
    ).toThrow();
  });

  it('trims a description and clears it with an empty text', () => {
    expect(toSetDescriptionBody('  Склад у дворі ')).toEqual({ description: 'Склад у дворі' });
    expect(toSetDescriptionBody('   ')).toEqual({ description: null });
  });
});
