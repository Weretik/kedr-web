import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useRoleForm } from './use-role-form';

import type { StaffRole } from '@admin/roles/model';

const role: StaffRole = {
  id: 'r-1',
  key: 'role-1',
  title: 'Склад',
  description: '',
  isLocked: false,
  userCount: 0,
  permissions: new Set(['catalog.products:view']),
  version: 1,
};

describe('useRoleForm', () => {
  it('saves the changed permissions with the texts', () => {
    const onSave = vi.fn();
    const { result } = renderHook(() => useRoleForm(role, onSave));

    act(() => result.current.update({ permissions: new Set(['catalog.media:view']) }));
    act(() => result.current.submit());

    expect(onSave).toHaveBeenCalledWith({
      title: 'Склад',
      description: '',
      permissions: new Set(['catalog.media:view']),
    });
  });

  it('does not save a title that is too short', () => {
    const onSave = vi.fn();
    const { result } = renderHook(() => useRoleForm(role, onSave));

    act(() => result.current.update({ title: 'С' }));
    act(() => result.current.submit());

    expect(onSave).not.toHaveBeenCalled();
    expect(result.current.errors.title).toBeDefined();
  });
});
