import { useAdminSession } from '@admin/core/auth';
import { SectionAccessProvider, useSectionAccess } from '@admin/shared/access';
import { StaffFromContactPanel } from '@admin/users/feature';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { CreateUserPanel } from './create-user-panel';

vi.mock('@admin/core/auth', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@admin/core/auth')>()),
  useAdminSession: vi.fn(),
}));
vi.mock('@admin/users/feature', () => ({ StaffFromContactPanel: vi.fn() }));

describe('CreateUserPanel', () => {
  it('fills in the employee and takes the right to edit from «Користувачі»', () => {
    vi.mocked(useAdminSession).mockReturnValue({
      status: 'authenticated',
      user: { permissions: new Set(['system.users:view', 'system.users:edit']) },
    } as unknown as ReturnType<typeof useAdminSession>);
    vi.mocked(StaffFromContactPanel).mockImplementation(function Panel({ contact }) {
      return <p>{`${contact.fullName} ${contact.email} ${useSectionAccess().canEdit}`}</p>;
    });

    render(
      <SectionAccessProvider value={{ canEdit: false, canDelete: false, canEditSeo: false }}>
        <CreateUserPanel
          employee={{ id: 'АлЛуб', name: 'АлЛуб', email: ' al@example.com ', phone: null }}
          onClose={vi.fn()}
          onCreated={vi.fn()}
        />
      </SectionAccessProvider>,
    );

    expect(screen.getByText('АлЛуб al@example.com true')).toBeTruthy();
  });
});
