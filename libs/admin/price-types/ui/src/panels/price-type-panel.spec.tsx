import { fireEvent, render, screen, within } from '@testing-library/react';
import { vi } from 'vitest';

import { PriceTypePanel } from './price-type-panel';

import type { ComponentProps } from 'react';

const priceType = { id: 4, name: 'МЕЛКИЙ ОПТ $', currency: 'UAH' as const };
const renderPanel = (change: Partial<ComponentProps<typeof PriceTypePanel>> = {}) => {
  const props: ComponentProps<typeof PriceTypePanel> = {
    priceType,
    mode: 'view',
    canEdit: true,
    saving: false,
    onEdit: vi.fn(),
    onClose: vi.fn(),
    onSave: vi.fn(),
    ...change,
  };
  render(<PriceTypePanel {...props} />);
  return props;
};

describe('PriceTypePanel', () => {
  it('shows the price type read-only with «Редагувати» for a role that may edit', () => {
    const props = renderPanel();

    const panel = screen.getByRole('dialog', { name: 'Тип ціни' });
    expect(within(panel).getByText('₴ UAH')).toBeTruthy();
    expect(within(panel).queryByRole('combobox')).toBeNull();
    fireEvent.click(within(panel).getByRole('button', { name: 'Редагувати' }));
    expect(props.onEdit).toHaveBeenCalled();
  });

  it('has no «Редагувати» for a role that may not edit', () => {
    renderPanel({ canEdit: false });

    expect(screen.queryByRole('button', { name: 'Редагувати' })).toBeNull();
  });

  it('saves the chosen currency', () => {
    const props = renderPanel({ mode: 'edit' });

    const save = screen.getByRole('button', { name: 'Зберегти' }) as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Валюта' }));
    fireEvent.click(screen.getByRole('option', { name: '$ Долар (USD)' }));
    expect(screen.getByText(/вважатимуться в доларах, без перерахунку сум/)).toBeTruthy();
    fireEvent.click(save);
    expect(props.onSave).toHaveBeenCalledWith('USD');
  });

  it('locks the panel while saving and shows the server reason', () => {
    renderPanel({
      mode: 'edit',
      saving: true,
      error: 'Роздрібний тип ціни сайту має бути в гривнях.',
    });

    expect(
      (screen.getByRole('button', { name: 'Збереження…' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    expect(screen.getByText('Роздрібний тип ціни сайту має бути в гривнях.')).toBeTruthy();
  });
});
