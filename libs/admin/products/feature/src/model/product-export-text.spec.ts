import { describe, expect, it } from 'vitest';

import { chosenCategoriesText, exportErrorMessage, productCountText } from './product-export-text';

const named = (name: string) => ({ id: 1, name, productCount: 1, children: [] });

describe('product export texts', () => {
  it.each([
    [1, '1 товар'],
    [454, '454 товари'],
    [11, '11 товарів'],
    [0, '0 товарів'],
  ])('counts %i products', (count, text) => {
    expect(productCountText(count)).toBe(text);
  });

  it('names the first five categories', () => {
    expect(chosenCategoriesText([])).toBeNull();
    expect(chosenCategoriesText([named('Завіси'), named('Замки')])).toBe('Вибрано: Завіси, Замки');
    expect(chosenCategoriesText('АБВГДЕЖ'.split('').map(named))).toBe(
      'Вибрано: А, Б, В, Г, Д і ще 2',
    );
  });

  it('shows the server reason for a deleted category and a general text otherwise', () => {
    expect(
      exportErrorMessage({ status: 400, fieldErrors: { categoryIds: ['Категорії вже немає.'] } }),
    ).toBe('Категорії вже немає.');
    expect(exportErrorMessage({ status: 429 })).toContain('за хвилину');
    expect(exportErrorMessage(new Error('x'))).toBe(
      'Не вдалося завантажити файл. Спробуйте ще раз.',
    );
  });
});
