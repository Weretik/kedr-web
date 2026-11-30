import { currencyChangeNote } from './currency-change-note';

const priceType = { id: 4, name: 'МЕЛКИЙ ОПТ $', currency: 'UAH' as const };

describe('currencyChangeNote', () => {
  it('says what a new currency changes for prices and orders', () => {
    expect(currencyChangeNote(priceType, 'USD')).toBe(
      'Усі ціни типу «МЕЛКИЙ ОПТ $» вважатимуться в доларах, без перерахунку сум. Товари за цим типом оформлюватимуться окремим замовленням у доларах.',
    );
  });

  it('says nothing while the currency stays the same', () => {
    expect(currencyChangeNote(priceType, 'UAH')).toBeNull();
  });
});
