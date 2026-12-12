import { fireEvent, render, screen } from '@testing-library/react';

import { CalculatorNotices } from './calculator-notices';

const props = {
  locale: 'uk' as const,
  notice: null,
  undo: null,
  shared: null,
  storageOff: false,
  onDismissNotice: vi.fn(),
  onUndo: vi.fn(),
  onRestoreOwn: vi.fn(),
};

describe('CalculatorNotices', () => {
  beforeEach(() => vi.clearAllMocks());

  it('offers to return the own calculation after opening a shared link', () => {
    render(<CalculatorNotices {...props} shared={{ invalid: ['abc'] }} />);
    expect(
      screen.getByText(
        /Відкрито розрахунок з посилання · Частину посилання не вдалося прочитати: abc/,
      ),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Повернути мій розрахунок' }));
    expect(props.onRestoreOwn).toHaveBeenCalled();
  });

  it('undoes a removed line and explains limits', () => {
    render(
      <CalculatorNotices
        {...props}
        undo={{ kind: 'removed', title: 'Ручка' }}
        notice={{ kind: 'limit', skipped: 3 }}
        storageOff
      />,
    );
    expect(screen.getByText('Рядок прибрано: Ручка')).toBeTruthy();
    expect(screen.getByText('У розрахунку може бути до 100 позицій. Не додано: 3')).toBeTruthy();
    expect(
      screen.getByText('Розрахунок не збережеться після перезавантаження сторінки'),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Повернути' }));
    expect(props.onUndo).toHaveBeenCalled();
  });
});
