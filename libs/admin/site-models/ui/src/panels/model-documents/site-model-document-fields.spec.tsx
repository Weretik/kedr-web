import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SiteModelDocumentFields } from './site-model-document-fields';

const renderFields = (props: { first?: boolean; titleError?: string } = {}) => {
  const calls = { onChange: vi.fn(), onMove: vi.fn(), onRemove: vi.fn(), onReplace: vi.fn() };
  const view = render(
    <SiteModelDocumentFields
      disabled={false}
      document={{ fileName: 'a.pdf', sizeBytes: 2048, titleUk: 'Паспорт', titleRu: '' }}
      first={props.first ?? false}
      last={false}
      titleError={props.titleError}
      {...calls}
    />,
  );
  return { ...calls, view };
};

describe('SiteModelDocumentFields', () => {
  it('shows the file and sends titles, moves, removal, and a new file', () => {
    const { view, ...calls } = renderFields();
    expect(screen.getByText('a.pdf · 2 КБ')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Назва російською'), {
      target: { value: 'Паспорт RU' },
    });
    expect(calls.onChange).toHaveBeenCalledWith({ titleRu: 'Паспорт RU' });
    fireEvent.click(screen.getByRole('button', { name: 'Вище: Паспорт' }));
    fireEvent.click(screen.getByRole('button', { name: 'Нижче: Паспорт' }));
    expect(calls.onMove.mock.calls).toEqual([[-1], [1]]);
    fireEvent.click(screen.getByRole('button', { name: 'Видалити: Паспорт' }));
    expect(calls.onRemove).toHaveBeenCalled();
    const file = new File(['%PDF-'], 'b.pdf', { type: 'application/pdf' });
    fireEvent.change(view.container.querySelector('input[type=file]')!, {
      target: { files: [file] },
    });
    expect(calls.onReplace).toHaveBeenCalledWith(file);
  });

  it('cannot move the first file up, and shows the title error', () => {
    renderFields({ first: true, titleError: 'Напишіть назву українською.' });
    expect(screen.getByRole('button', { name: 'Вище: Паспорт' })).toHaveProperty('disabled', true);
    expect(screen.getByText('Напишіть назву українською.')).toBeTruthy();
  });
});
