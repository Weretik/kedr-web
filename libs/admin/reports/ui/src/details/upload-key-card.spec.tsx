import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { UploadKeyCard } from './upload-key-card';

const props = { busy: false, createdKey: null, error: null, onCreate: vi.fn(), onRevoke: vi.fn() };

describe('UploadKeyCard', () => {
  it('offers to make a key when none works', () => {
    const onCreate = vi.fn();
    render(
      <UploadKeyCard
        {...props}
        onCreate={onCreate}
        state={{ active: false, prefix: null, createdAt: null, lastUsedAt: null }}
      />,
    );

    expect(screen.getByText('Ключа немає: скрипт не може завантажувати.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Відкликати' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Створити ключ' }));
    expect(onCreate).toHaveBeenCalledOnce();
  });

  it('shows a new key once and lets it be revoked', () => {
    const onRevoke = vi.fn();
    render(
      <UploadKeyCard
        {...props}
        createdKey="kedr_rep_AbCdEfGh"
        onRevoke={onRevoke}
        state={{
          active: true,
          prefix: 'kedr_rep_AbCd',
          createdAt: '2026-12-16T15:00:00Z',
          lastUsedAt: null,
        }}
      />,
    );

    expect((screen.getByLabelText('Ключ') as HTMLInputElement).value).toBe('kedr_rep_AbCdEfGh');
    expect(screen.getByText(/Ключ діє: kedr_rep_AbCd…/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Відкликати' }));
    expect(onRevoke).toHaveBeenCalledOnce();
  });
});
