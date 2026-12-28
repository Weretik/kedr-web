import { useGetStaffRoleOptionsQuery } from '@admin/users/data-access';
import { CreateStaffPanel } from '@admin/users/ui';

import { useStaffAccountActions } from '../hooks/staff/use-staff-account-actions';
import { useStaffCandidateSearch } from '../hooks/staff/use-staff-candidate-search';

interface StaffFromContactPanelProps {
  contact: { email: string; fullName: string };
  onClose: () => void;
  /** Receives the notice of the created user. */
  onCreated: (notice: string) => void;
}

/**
 * «Новий користувач» opened from another list (a 1C employee): the name and email are filled in, the
 * administrator chooses the role and the password. No letter is sent to the email.
 */
export function StaffFromContactPanel({ contact, onClose, onCreated }: StaffFromContactPanelProps) {
  const roles = useGetStaffRoleOptionsQuery().currentData ?? [];
  const actions = useStaffAccountActions(onCreated);
  const search = useStaffCandidateSearch();
  return (
    <CreateStaffPanel
      candidates={search.candidates}
      candidatesLoading={search.loading}
      error={actions.error}
      initial={contact}
      onCandidateSearch={search.onSearch}
      onClose={onClose}
      onGrant={actions.submitGrant}
      onModeChange={actions.clearError}
      onSubmit={actions.submitCreate}
      open
      roles={roles}
      submitting={actions.creating}
    />
  );
}
