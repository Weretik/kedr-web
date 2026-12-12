import { fireEvent, render, screen, within } from '@testing-library/react';

import { CalculatorSheet } from './calculator-sheet';
import { calculatorLine, calculatorTotals } from '../../testing/calculator.fixture';

const props = {
  locale: 'uk' as const,
  lines: [calculatorLine(10234)],
  totals: calculatorTotals(),
  ready: true,
  locked: false,
  flashCode: null,
  onQuantityChange: vi.fn(() => true),
  onRemove: vi.fn(),
  onRetryLookups: vi.fn(),
};

describe('CalculatorSheet', () => {
  beforeEach(() => vi.clearAllMocks());

  it('shows a skeleton before the browser restores the calculation, then the empty state', () => {
    const { rerender } = render(<CalculatorSheet {...props} ready={false} />);
    expect(screen.getByRole('status').getAttribute('aria-busy')).toBe('true');
    rerender(<CalculatorSheet {...props} lines={[]} />);
    expect(screen.getByText('Розрахунок порожній')).toBeTruthy();
  });

  it('commits a typed quantity on Enter and names the product on every control', () => {
    render(<CalculatorSheet {...props} />);
    const input = screen.getByRole('textbox', { name: 'Кількість: Ручка 10234' });
    fireEvent.change(input, { target: { value: '15' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(props.onQuantityChange).toHaveBeenCalledWith(10234, 15);

    fireEvent.click(screen.getByRole('button', { name: 'Збільшити кількість: Ручка 10234' }));
    expect(props.onQuantityChange).toHaveBeenCalledWith(10234, 3);
    fireEvent.click(screen.getByRole('button', { name: 'Прибрати: Ручка 10234' }));
    expect(props.onRemove).toHaveBeenCalledWith(10234);
  });

  it('greys a blocked line, says why in words and gives it no sum', () => {
    render(
      <CalculatorSheet
        {...props}
        lines={[calculatorLine(5, { status: 'out-of-stock' })]}
        totals={calculatorTotals({
          orderablePositions: 0,
          units: 0,
          total: 0,
          blockedPositions: 1,
        })}
      />,
    );
    const row = screen.getAllByRole('row')[1];
    expect(within(row).getByText(/Немає в наявності · не входить у суму/)).toBeTruthy();
    expect(within(row).getAllByText('—').length).toBeGreaterThan(0);
  });

  it('offers a retry for lines that could not be checked and shows the old price when it changed', () => {
    render(
      <CalculatorSheet
        {...props}
        lines={[
          calculatorLine(1, { status: 'lookup-failed', product: null }),
          calculatorLine(2, { previousUnitPrice: 90 }),
        ]}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Перевірити ще раз' }));
    expect(props.onRetryLookups).toHaveBeenCalled();
    expect(screen.getByText(/Ціна змінилась, було/)).toBeTruthy();
  });

  it('locks the controls while the order is being sent', () => {
    render(<CalculatorSheet {...props} locked />);
    expect(
      (screen.getByRole('button', { name: 'Прибрати: Ручка 10234' }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });
});
