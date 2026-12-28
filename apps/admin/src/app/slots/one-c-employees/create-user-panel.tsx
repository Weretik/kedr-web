import { sectionAccess, useAdminSession } from '@admin/core/auth';
import { SectionAccessProvider } from '@admin/shared/access';
import { StaffFromContactPanel } from '@admin/users/feature';

import type { CreateUserPanelProps } from '@admin/one-c-employees/feature';

/**
 * App slot of «Співробітники 1С»: «Новий користувач» filled in from the employee. The page itself is
 * read-only, so the panel takes the access of «Користувачі», where the user is created.
 */
export function CreateUserPanel({ employee, onClose, onCreated }: CreateUserPanelProps) {
  const session = useAdminSession();
  if (session.status !== 'authenticated') return null;
  return (
    <SectionAccessProvider value={sectionAccess(session.user, ['system.users'])}>
      <StaffFromContactPanel
        contact={{ email: employee.email.trim(), fullName: employee.name }}
        onClose={onClose}
        onCreated={onCreated}
      />
    </SectionAccessProvider>
  );
}
