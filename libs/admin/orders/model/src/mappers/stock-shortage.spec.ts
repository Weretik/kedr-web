import { stockShortage } from './stock-shortage';

describe('stockShortage', () => {
  it('names the stock and the ordered quantity when the order asks for more', () => {
    expect(stockShortage(18, 24)).toBe('Є 18 шт., у замовленні 24');
  });

  it('says nothing while the stock is enough or unknown', () => {
    expect(stockShortage(18, 18)).toBeNull();
    expect(stockShortage(null, 5)).toBeNull();
  });
});
