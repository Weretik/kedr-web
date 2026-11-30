import { priceTypeErrorMessage } from './price-type-error-message';

describe('priceTypeErrorMessage', () => {
  it('shows the server reason for the site retail price type', () => {
    expect(
      priceTypeErrorMessage({
        status: 409,
        code: 'Unknown',
        message: 'Роздрібний тип ціни сайту має бути в гривнях.',
      }),
    ).toBe('Роздрібний тип ціни сайту має бути в гривнях.');
  });

  it('words a missing type, a forbidden change, and any other failure', () => {
    expect(priceTypeErrorMessage({ status: 404, code: 'NotFound' })).toBe(
      'Цього типу ціни вже немає. Оновіть список.',
    );
    expect(priceTypeErrorMessage({ status: 403, code: 'Forbidden' })).toBe(
      'Недостатньо прав, щоб змінити валюту.',
    );
    expect(priceTypeErrorMessage(new Error('network'))).toBe(
      'Не вдалося зберегти валюту. Спробуйте ще раз.',
    );
  });
});
