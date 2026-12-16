import { describe, expect, it } from 'vitest';

import { mapStaffAccount, mapStaffCandidates, mapStaffRoleOptions } from './staff-account.mapper';

import type {
  StaffAccountResponse,
  StaffCandidateResponse,
} from '../contracts/staff-account.contract';

describe('staff account mapper', () => {
  it('maps an account and turns a missing avatar into null', () => {
    const response = {
      id: 'u-1',
      email: 'manager@kedr.ua',
      fullName: 'Менеджер',
      role: 'Manager',
      roleTitle: 'Менеджер',
      isBlocked: false,
    } as StaffAccountResponse;
    expect(mapStaffAccount(response)).toEqual({ ...response, avatarUrl: null });
  });

  it('keeps only the fields a candidate needs', () => {
    const candidate = {
      id: 'u-2',
      email: 'client@kedr.ua',
      fullName: 'Клієнт',
      isCustomer: true,
      extra: 'ignored',
    } as unknown as StaffCandidateResponse;
    expect(mapStaffCandidates([candidate])).toEqual([
      { id: 'u-2', email: 'client@kedr.ua', fullName: 'Клієнт', isCustomer: true },
    ]);
  });

  it('rejects a response with an unknown role instead of passing it on', () => {
    expect(() =>
      mapStaffAccount({
        id: 'u-3',
        email: 'x@kedr.ua',
        fullName: 'X',
        role: 'Owner',
        isBlocked: false,
      }),
    ).toThrow();
  });

  it('keeps the key and title of each role for the role choice', () => {
    const roles = [
      { id: 'r-1', key: 'warehouse', title: 'Склад', description: '', isLocked: false },
    ];
    expect(mapStaffRoleOptions(roles)).toEqual([{ key: 'warehouse', title: 'Склад' }]);
  });
});
