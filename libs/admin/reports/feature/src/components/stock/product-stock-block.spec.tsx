import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ProductStockBlock } from './product-stock-block';

const api = vi.hoisted(() => ({ product: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({ useGetStockProductQuery: api.product }));
vi.mock('@admin/reports/ui', () => ({
  ProductStockView: ({ product }: { product: { name: string } }) => <p>Склад {product.name}</p>,
}));

describe('ProductStockBlock', () => {
  it('asks the product by its id as the 1C code (SC-26)', () => {
    api.product.mockReturnValue({ data: { name: 'Циліндр' }, isError: false });
    render(<ProductStockBlock productId={7319} />);
    expect(api.product).toHaveBeenCalledWith({ code: '7319' }, { skip: false });
    expect(screen.getByText('Склад Циліндр')).toBeTruthy();
  });

  it('shows nothing for a product without movement', () => {
    api.product.mockReturnValue({ isError: true, error: { code: 'NotFound' } });
    const { container } = render(<ProductStockBlock productId={1} />);
    expect(container.textContent).toBe('');
  });

  it('says when the stock could not be read', () => {
    api.product.mockReturnValue({ isError: true, error: { code: 'Network' } });
    render(<ProductStockBlock productId={1} />);
    expect(screen.getByText('Не вдалося завантажити склад товару.')).toBeTruthy();
  });
});
