import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { CodeLinkPanel } from './code-link-panel';

const row = {
  name: 'Ручка Rio чорна',
  months: 4,
  lastMonth: null,
  quantity: 40,
  dollars: 520,
  suggestions: [{ code: '1201', name: 'Ручка Rio біла', similarity: 0.93 }],
};

describe('CodeLinkPanel', () => {
  it('saves a typed code', () => {
    const onSave = vi.fn();
    render(
      <CodeLinkPanel error={null} onClose={vi.fn()} onSave={onSave} row={row} saving={false} />,
    );
    fireEvent.change(screen.getByLabelText('Код 1С'), { target: { value: ' 7319 ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(onSave).toHaveBeenCalledWith('7319');
  });

  it('saves a chosen suggestion and waits while saving', () => {
    const onSave = vi.fn();
    const { rerender } = render(
      <CodeLinkPanel error={null} onClose={vi.fn()} onSave={onSave} row={row} saving={false} />,
    );
    fireEvent.click(screen.getByLabelText('Ручка Rio біла · 1201 · 93 %'));
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(onSave).toHaveBeenCalledWith('1201');
    rerender(
      <CodeLinkPanel error="Код не знайдено" onClose={vi.fn()} onSave={onSave} row={row} saving />,
    );
    expect(screen.getByText('Код не знайдено')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Зберегти' })).toHaveProperty('disabled', true);
  });
});
