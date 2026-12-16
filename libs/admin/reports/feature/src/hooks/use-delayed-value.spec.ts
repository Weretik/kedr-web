import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useDelayedValue } from './use-delayed-value';

afterEach(() => vi.useRealTimers());

describe('useDelayedValue', () => {
  it('gives the new value only after a pause', () => {
    vi.useFakeTimers();
    const { rerender, result } = renderHook(({ value }) => useDelayedValue(value), {
      initialProps: { value: 'р' },
    });

    rerender({ value: 'ру' });
    expect(result.current).toBe('р');
    act(() => vi.advanceTimersByTime(300));
    expect(result.current).toBe('ру');
  });
});
