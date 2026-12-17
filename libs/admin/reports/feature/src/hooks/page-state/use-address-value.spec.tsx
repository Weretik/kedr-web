import { act, renderHook } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { useAddressValue } from './use-address-value';

import type { ReactNode } from 'react';

const views = ['seasonal', 'all'] as const;

const render = (address: string) =>
  renderHook(
    () => {
      const [value, setValue] = useAddressValue('view', views, 'seasonal');
      return { value, setValue, search: useLocation().search };
    },
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
      ),
    },
  );

describe('useAddressValue', () => {
  it('reads an allowed value and falls back to the default otherwise', () => {
    expect(render('/x?view=all').result.current.value).toBe('all');
    expect(render('/x?view=other').result.current.value).toBe('seasonal');
  });

  it('writes the value and leaves the default out of the address, keeping other keys', () => {
    const { result } = render('/x?year=2026');

    act(() => result.current.setValue('all'));
    expect(result.current.search).toBe('?year=2026&view=all');

    act(() => result.current.setValue('seasonal'));
    expect(result.current.search).toBe('?year=2026');
  });
});
