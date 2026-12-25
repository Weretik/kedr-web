import { describe, expect, it } from 'vitest';

import { canChangeOwnCredentials } from './staff-profile';

const profileWith = (role: string) => ({
  avatarUrl: null,
  email: 'o@kedr.ua',
  fullName: 'Олена',
  id: 'u-1',
  role,
  roleTitle: role,
});

describe('canChangeOwnCredentials', () => {
  it('allows both administrator roles and no other', () => {
    expect(canChangeOwnCredentials(profileWith('Admin'))).toBe(true);
    expect(canChangeOwnCredentials(profileWith('SeoAdmin'))).toBe(true);
    expect(canChangeOwnCredentials(profileWith('Manager'))).toBe(false);
  });
});
