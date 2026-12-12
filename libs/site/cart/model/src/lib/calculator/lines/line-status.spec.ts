import { calculatorLineStatus } from './line-status';

const product = { code: 1, title: 'P', slug: 'p', unitPrice: 10, inStock: true };

describe('calculator line status', () => {
  it('follows the product purchase mode', () => {
    expect(calculatorLineStatus({ state: 'found', product }, 'cart')).toBe('orderable');
    expect(calculatorLineStatus({ state: 'found', product }, 'request-stock')).toBe('out-of-stock');
    expect(calculatorLineStatus({ state: 'found', product }, 'request-price')).toBe('no-price');
  });

  it('marks missing, failed and pending lookups', () => {
    expect(calculatorLineStatus({ state: 'missing' }, null)).toBe('not-public');
    expect(calculatorLineStatus({ state: 'failed' }, null)).toBe('lookup-failed');
    expect(calculatorLineStatus(undefined, null)).toBe('loading');
  });
});
