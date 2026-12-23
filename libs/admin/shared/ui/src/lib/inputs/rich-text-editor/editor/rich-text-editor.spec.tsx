import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { RichTextEditor } from './rich-text-editor';

describe('RichTextEditor', () => {
  it('renders stored HTML through the schema in read-only mode without a toolbar', () => {
    render(<RichTextEditor label="Опис" readOnly value="<h2>Заголовок</h2><p>Текст</p>" />);

    expect(screen.getByRole('heading', { name: 'Заголовок' })).toBeTruthy();
    expect(screen.getByRole('textbox', { name: 'Опис' }).getAttribute('contenteditable')).toBe(
      'false',
    );
  });

  it('takes an outside value without reporting a change back', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <RichTextEditor label="Опис" onChange={onChange} value="<p>Старий</p>" />,
    );

    rerender(<RichTextEditor label="Опис" onChange={onChange} value="<p>Новий</p>" />);

    expect(screen.getByText('Новий')).toBeTruthy();
    expect(onChange.mock.calls).toEqual([]);
  });

  it('puts a picked library picture into the text with its file id', () => {
    const onChange = vi.fn();
    render(
      <RichTextEditor
        label="Опис"
        onChange={onChange}
        onPickPicture={(insert) =>
          insert({
            alt: 'Завіса',
            fileId: 20,
            height: 600,
            url: 'https://cdn.test/a.webp',
            width: 800,
          })
        }
        value="<p>Текст</p>"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Додати фото з медіатеки' }));

    const picture = screen.getByRole('img', { name: 'Завіса' });
    expect(picture.getAttribute('src')).toBe('https://cdn.test/a.webp');
    const html = onChange.mock.lastCall?.[0] as string;
    expect(html).toContain('data-media-file-id="20"');
    expect(html).toContain('width="800"');
    expect(html).toContain('<p>Текст</p>');
  });

  it('keeps saved library pictures and drops pictures from elsewhere', () => {
    render(
      <RichTextEditor
        label="Опис"
        onPickPicture={vi.fn()}
        value={
          '<p>Текст</p><img alt="Своя" data-media-file-id="20" src="https://cdn.test/a.webp">' +
          '<img alt="Чужа" src="https://example.com/b.jpg">'
        }
      />,
    );

    expect(screen.getByRole('img', { name: 'Своя' })).toBeTruthy();
    expect(screen.queryByRole('img', { name: 'Чужа' })).toBeNull();
  });

  it('has no picture button for texts without pictures', () => {
    render(<RichTextEditor label="Опис" value="" />);

    expect(screen.queryByRole('button', { name: 'Додати фото з медіатеки' })).toBeNull();
  });
});
