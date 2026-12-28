import { formatQuantity, totalQuantity } from './stock-quantity';

const at = (quantity: number) => ({ warehouseId: '1', warehouseName: 'Магазин', quantity });

describe('stock quantity', () => {
  it('adds the warehouses without a floating-point tail', () => {
    expect(totalQuantity([at(0.1), at(0.2)])).toBe(0.3);
    expect(totalQuantity([])).toBe(0);
  });

  it('writes thousands and fractions the Ukrainian way', () => {
    expect(formatQuantity(1240).replace(/\s/g, ' ')).toBe('1 240');
    expect(formatQuantity(0.5)).toBe('0,5');
  });
});
