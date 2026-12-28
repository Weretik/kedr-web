import { pageKey } from './page-key';

describe('pageKey', () => {
  it('is the same for the tabs of one menu page', () => {
    expect(pageKey('/reports/abc')).toBe('/reports/overview');
    expect(pageKey('/reports/seasonality/')).toBe('/reports/overview');
    expect(pageKey('/reports/stock/slow')).toBe('/reports/stock/summary');
  });

  it('is the address itself for every other page', () => {
    expect(pageKey('/products')).toBe('/products');
    expect(pageKey('/products/27100')).toBe('/products/27100');
  });
});
