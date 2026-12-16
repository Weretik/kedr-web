import { describe, expect, it } from 'vitest';

import { validateRoleForm } from './role-form-rules';

describe('role form rules', () => {
  it('asks for a title of 2 to 60 characters', () => {
    expect(validateRoleForm({ title: ' a ', description: '' }).title).toBe(
      'Назва має містити від 2 до 60 символів.',
    );
    expect(validateRoleForm({ title: 'x'.repeat(61), description: '' }).title).toBeDefined();
    expect(validateRoleForm({ title: 'Склад', description: '' })).toEqual({});
  });

  it('keeps the description within 200 characters', () => {
    expect(validateRoleForm({ title: 'Склад', description: 'x'.repeat(201) }).description).toBe(
      'Опис — до 200 символів.',
    );
  });
});
