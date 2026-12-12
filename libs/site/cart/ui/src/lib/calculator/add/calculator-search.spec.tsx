import { fireEvent, render, screen } from '@testing-library/react';

import { CalculatorSearch } from './calculator-search';
import { calculatorProduct } from '../../testing/calculator.fixture';

const props = {
  locale: 'uk' as const,
  term: '10',
  state: 'ok' as const,
  products: [calculatorProduct(10), calculatorProduct(102)],
  disabled: false,
  onTermChange: vi.fn(),
  onPick: vi.fn(),
};

describe('CalculatorSearch', () => {
  beforeEach(() => vi.clearAllMocks());

  it('is a combobox: arrows move the active option and Enter adds it', () => {
    render(<CalculatorSearch {...props} />);
    const box = screen.getByRole('combobox', { name: 'Артикул або назва' });
    fireEvent.focus(box);
    expect(box.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('точний артикул')).toBeTruthy();

    fireEvent.keyDown(box, { key: 'ArrowDown' });
    expect(box.getAttribute('aria-activedescendant')).toMatch(/-1$/);
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(props.onPick).toHaveBeenCalledWith(props.products[1]);
  });

  it('says when nothing was found or the search failed', () => {
    const { rerender } = render(<CalculatorSearch {...props} products={[]} />);
    fireEvent.focus(screen.getByRole('combobox'));
    expect(screen.getByText('Нічого не знайдено — перевірте артикул')).toBeTruthy();
    rerender(<CalculatorSearch {...props} state="failed" />);
    expect(screen.getByText('Не вдалося завантажити, спробуйте ще раз')).toBeTruthy();
  });
});
