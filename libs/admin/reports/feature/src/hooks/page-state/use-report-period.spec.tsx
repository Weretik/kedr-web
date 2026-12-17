import { act, renderHook } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useReportPeriod } from './use-report-period';

import type { ReactNode } from 'react';

const api = vi.hoisted(() => ({ months: vi.fn() }));
vi.mock('@admin/reports/data-access', () => ({ useGetSalesMonthsQuery: api.months }));

const month = (value: string, isWholeMonth = true) => ({ month: value, isWholeMonth });

const render = (address: string) =>
  renderHook(
    () => {
      const view = useReportPeriod();
      return { view, location: useLocation() };
    },
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
      ),
    },
  );

describe('useReportPeriod', () => {
  beforeEach(() => {
    api.months.mockReset().mockReturnValue({
      // The API order: newest first (kedr-web #218); the default is still the newest whole month.
      data: [
        month('2026-12-01', false),
        month('2026-11-01'),
        month('2026-10-01'),
        month('2025-11-01'),
      ],
      isError: false,
      isLoading: false,
    });
  });

  it('reads the newest whole month and builds links that carry it', () => {
    const { result } = render('/reports/buyer-flow');

    expect(result.current.view.period).toEqual({
      kind: 'month',
      year: 2026,
      from: '2026-11-01',
      to: '2026-11-01',
    });
    expect(result.current.view.link('/reports/abc')).toBe(
      '/reports/abc?period=month&month=2026-11-01',
    );
  });

  it('writes «За рік» into the address and keeps the other values (SC-10)', () => {
    const { result } = render('/reports/buyer-flow?group=new&month=2026-11-01');

    act(() =>
      result.current.view.setPeriod({
        kind: 'year',
        year: 2026,
        from: '2026-01-01',
        to: '2026-11-01',
      }),
    );

    expect(result.current.location.search).toBe(
      '?group=new&period=year&year=2026&from=2026-01-01&to=2026-11-01',
    );
  });

  it('has no period without stored months', () => {
    api.months.mockReturnValue({ data: [], isError: false, isLoading: false });
    const { result } = render('/reports/buyer-flow');

    expect(result.current.view.period).toBeNull();
    expect(result.current.view.noMonths).toBe(true);
  });
});
