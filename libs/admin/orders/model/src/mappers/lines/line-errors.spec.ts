import { lineErrors } from './line-errors';

describe('lineErrors', () => {
  const line = { stock: 11, quantity: 1, issue: null };

  it('says nothing about a line that can be ordered', () => {
    expect(lineErrors(line, '')).toEqual([]);
  });

  it('names the price problem before the quantity above the stock', () => {
    expect(lineErrors({ ...line, quantity: 24, issue: 'Замала ціна.' }, '')).toEqual([
      { label: 'Знижка', text: 'Замала ціна.' },
      { label: 'Кількість', text: 'Є 11 шт., у замовленні 24' },
    ]);
  });

  it('shows the typing error instead of the price problem of the last valid amount', () => {
    expect(lineErrors({ ...line, issue: 'Замала ціна.' }, 'Вкажіть суму.')).toEqual([
      { label: 'Знижка/Націнка', text: 'Вкажіть суму.' },
    ]);
  });
});
