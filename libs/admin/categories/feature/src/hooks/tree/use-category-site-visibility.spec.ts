import { useSetCategorySiteVisibilityMutation } from '@admin/categories/data-access';
import { useRefreshSiteMutation } from '@admin/site-refresh/data-access';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useCategorySiteVisibility } from './use-category-site-visibility';

import type { AdminCategory } from '@admin/categories/model';

vi.mock('@admin/categories/data-access', () => ({
  useSetCategorySiteVisibilityMutation: vi.fn(),
}));

const shown = { id: 4, isShownOnSite: true } as AdminCategory;
vi.mock('@admin/site-refresh/data-access', () => ({ useRefreshSiteMutation: vi.fn() }));

const trigger = vi.fn();
const refresh = vi.fn();

describe('useCategorySiteVisibility', () => {
  beforeEach(() => {
    trigger.mockReset();
    refresh.mockReset();
    vi.mocked(useRefreshSiteMutation).mockReturnValue([refresh, {}] as never);
    vi.mocked(useSetCategorySiteVisibilityMutation).mockReturnValue([
      trigger,
      { isLoading: false },
    ] as never);
  });

  it('hides the asked category, closes the dialog, and reports it (SC-002)', async () => {
    trigger.mockReturnValue({ unwrap: () => Promise.resolve() });
    const onNotice = vi.fn();
    const { result } = renderHook(() => useCategorySiteVisibility(onNotice));
    act(() => result.current.ask(shown));
    expect(result.current.target).toBe(shown);

    await act(() => result.current.confirm());

    expect(trigger).toHaveBeenCalledWith({ id: 4, isShownOnSite: false });
    expect(result.current.target).toBeNull();
    expect(onNotice).toHaveBeenCalledWith('Категорію сховано з сайту.');
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it('keeps the dialog open with an error when the change fails', async () => {
    trigger.mockReturnValue({ unwrap: () => Promise.reject(new Error()) });
    const { result } = renderHook(() => useCategorySiteVisibility(vi.fn()));
    act(() => result.current.ask(shown));

    await act(() => result.current.confirm());

    expect(result.current.target).toBe(shown);
    expect(result.current.error).toBe('Не вдалося змінити показ на сайті. Спробуйте ще раз.');
    expect(refresh).not.toHaveBeenCalled();
  });
});
