import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useStockMonth } from './use-stock-month';
import { answer, stockMonth } from '../../testing/stock-fixtures';

import type { ReactNode } from 'react';

const api = vi.hoisted(() => ({ months: vi.fn(), groups: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockMonthsQuery: api.months,
  useGetStockGroupsQuery: api.groups,
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <MemoryRouter initialEntries={['/reports/stock/slow?month=2030-01-01']}>{children}</MemoryRouter>
);

describe('useStockMonth', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2027-01-05T12:00:00Z'));
    api.groups.mockReturnValue(answer([]));
  });
  afterEach(() => vi.useRealTimers());

  it('falls back to the newest whole month when the year has none yet (R-26)', () => {
    api.months.mockReturnValue(
      answer([stockMonth('2027-01-01', true), stockMonth('2026-12-01'), stockMonth('2026-11-01')]),
    );
    const { result } = renderHook(() => useStockMonth(), { wrapper });
    expect(result.current.month).toBe('2026-12-01');
    expect(result.current.link('/reports/stock/purchases', { kind: 'under' })).toBe(
      '/reports/stock/purchases?month=2026-12-01&kind=under',
    );
  });

  it('keeps a chosen month in the address', () => {
    api.months.mockReturnValue(answer([stockMonth('2026-12-01'), stockMonth('2026-11-01')]));
    const { result } = renderHook(() => useStockMonth(), { wrapper });
    act(() => result.current.setMonth('2026-11-01'));
    expect(result.current.month).toBe('2026-11-01');
  });
});
