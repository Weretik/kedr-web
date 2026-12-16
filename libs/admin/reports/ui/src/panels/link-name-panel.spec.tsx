import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { LinkNamePanel } from './link-name-panel';

const row = {
  key: 'ручка а',
  name: 'Ручка А',
  lines: 2,
  targetCode: null,
  targetName: null,
  isManual: false,
};

const props = {
  kind: 'product' as const,
  row,
  search: 'ручка',
  onSearchChange: vi.fn(),
  candidates: [
    { code: '101', name: 'Ручка А' },
    { code: '102', name: 'Ручка Б' },
  ],
  loading: false,
  selected: '',
  onSelect: vi.fn(),
  onSave: vi.fn(),
  onClose: vi.fn(),
  saving: false,
  error: null,
};

describe('LinkNamePanel', () => {
  it('lets the user pick a product and save only after a pick', () => {
    const onSelect = vi.fn();
    const onSave = vi.fn();
    const { rerender } = render(<LinkNamePanel {...props} onSave={onSave} onSelect={onSelect} />);

    expect(screen.getByRole('button', { name: 'Зберегти' }).hasAttribute('disabled')).toBe(true);
    fireEvent.click(screen.getByLabelText('Ручка Б · 102'));
    expect(onSelect).toHaveBeenCalledWith('102');

    rerender(<LinkNamePanel {...props} onSave={onSave} onSelect={onSelect} selected="102" />);
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(onSave).toHaveBeenCalledOnce();
  });

  it('shows the save error and an empty search', () => {
    render(<LinkNamePanel {...props} candidates={[]} error="Товар не знайдено." />);

    expect(screen.getByText('Нічого не знайдено. Змініть пошук.')).toBeTruthy();
    expect(screen.getByText('Товар не знайдено.')).toBeTruthy();
  });
});
