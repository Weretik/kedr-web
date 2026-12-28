import { warehouseErrorMessage } from './warehouse-error-message';

describe('warehouseErrorMessage', () => {
  it('names the reason of a refused save', () => {
    expect(warehouseErrorMessage({ status: 403 })).toBe(
      'Недостатньо прав, щоб змінити опис складу.',
    );
    expect(warehouseErrorMessage({ status: 400, message: 'Опис задовгий.' })).toBe(
      'Опис задовгий.',
    );
    expect(warehouseErrorMessage(undefined)).toBe('Не вдалося зберегти опис. Спробуйте ще раз.');
  });
});
