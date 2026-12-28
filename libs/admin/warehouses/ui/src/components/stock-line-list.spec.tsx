import { render, screen } from '@testing-library/react';

import { StockBars } from './stock-bars';
import { StockLineList } from './stock-line-list';

const warehouses = [
  { warehouseId: '3', warehouseName: 'Новый-Склад', quantity: 96 },
  { warehouseId: '4', warehouseName: 'Склад Космос', quantity: 40 },
];
const items = () => screen.getAllByRole('listitem').map((item) => item.textContent);

describe('stock by warehouse', () => {
  it('lists each warehouse and the sum under them', () => {
    render(<StockLineList warehouses={warehouses} />);

    expect(items()).toEqual(['Новый-Склад96', 'Склад Космос40', 'Разом136']);
  });

  it('puts the sum above the bars', () => {
    render(<StockBars warehouses={warehouses} />);

    expect(screen.getByText('136')).toBeTruthy();
    expect(items()).toEqual(['Новый-Склад96 шт.', 'Склад Космос40 шт.']);
  });
});
