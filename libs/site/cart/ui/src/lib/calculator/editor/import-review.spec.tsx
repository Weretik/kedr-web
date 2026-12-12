import { render, screen, fireEvent } from '@testing-library/react';

import { ImportReview } from './import-review';

it('offers correction for the actual source line', () => {
  const change = vi.fn();
  render(
    <ImportReview
      locale="ru"
      text="bad"
      review={[{ row: undefined, raw: 'bad', index: 1, issue: 'syntax' }]}
      change={change}
      check={vi.fn()}
      accept={vi.fn()}
      close={vi.fn()}
    />,
  );
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '1 2' } });
  expect(change).toHaveBeenCalledWith('1 2');
  expect(screen.getByText(/формат/i)).toBeTruthy();
});
it('selects the problematic source for editing', () => {
  render(
    <ImportReview
      locale="uk"
      text={'11 2\nbad'}
      review={[{ row: undefined, raw: 'bad', index: 2, issue: 'syntax' }]}
      change={vi.fn()}
      check={vi.fn()}
      accept={vi.fn()}
      close={vi.fn()}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: /Виправити/ }));
  const input = screen.getByRole('textbox') as HTMLTextAreaElement;
  expect(input.value.slice(input.selectionStart, input.selectionEnd)).toBe('bad');
});
