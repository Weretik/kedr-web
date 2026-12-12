import { fireEvent, render, screen } from '@testing-library/react';

import { PastePanel } from './paste-panel';
import { calculatorProduct } from '../../testing/calculator.fixture';

const props = {
  locale: 'ru' as const,
  open: true,
  text: '10234 20\nручка 2',
  recognising: false,
  outcomes: [
    {
      kind: 'recognised' as const,
      lineNumber: 1,
      raw: '10234 20',
      product: calculatorProduct(10234),
      quantity: 20,
    },
    {
      kind: 'ambiguous' as const,
      lineNumber: 2,
      raw: 'ручка 2',
      quantity: 2,
      choices: [calculatorProduct(1), calculatorProduct(2)],
    },
  ],
  truncated: 0,
  choices: {},
  skipped: new Set<number>(),
  addableCount: 1,
  disabled: false,
  onOpenChange: vi.fn(),
  onTextChange: vi.fn(),
  onInsertExample: vi.fn(),
  onRecognise: vi.fn(),
  onChoose: vi.fn(),
  onSkip: vi.fn(),
  onAdd: vi.fn(),
};

describe('PastePanel', () => {
  beforeEach(() => vi.clearAllMocks());

  it('reports every line in words and adds the recognised ones', () => {
    render(<PastePanel {...props} />);
    expect(screen.getByText('Распознано')).toBeTruthy();
    expect(screen.getByText('Найдено несколько товаров — выберите нужный')).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: /Ручка 2/ }));
    expect(props.onChoose).toHaveBeenCalledWith(2, 2);
    fireEvent.click(screen.getByRole('button', { name: 'Пропустить' }));
    expect(props.onSkip).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole('button', { name: 'Добавить в расчёт: 1' }));
    expect(props.onAdd).toHaveBeenCalled();
  });

  it('moves focus to the first line that needs attention', () => {
    render(<PastePanel {...props} />);
    expect(document.activeElement?.textContent).toContain('Строка 2');
  });

  it('cannot recognise an empty list', () => {
    render(<PastePanel {...props} text=" " outcomes={null} />);
    expect((screen.getByRole('button', { name: 'Распознать' }) as HTMLButtonElement).disabled).toBe(
      true,
    );
  });
});
