import { act, renderHook } from '@testing-library/react';
import { MemoryRouter, useSearchParams } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { useAddressUpdate } from './use-address-update';

import type { ReactNode } from 'react';

describe('useAddressUpdate', () => {
  it('writes two values in one step and leaves a default out', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={['/x?mode=overYear&month=2026-11-01']}>{children}</MemoryRouter>
    );
    const { result } = renderHook(
      () => ({ update: useAddressUpdate(), params: useSearchParams()[0] }),
      { wrapper },
    );
    act(() => result.current.update({ mode: null, minMonths: '12' }));
    expect(result.current.params.toString()).toBe('month=2026-11-01&minMonths=12');
  });
});
