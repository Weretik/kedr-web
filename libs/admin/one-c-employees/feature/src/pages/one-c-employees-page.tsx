import { useGetOneCEmployeesQuery } from '@admin/one-c-employees/data-access';
import { filterEmployees, hasEmail } from '@admin/one-c-employees/model';
import { EmployeesDataGrid } from '@admin/one-c-employees/ui';
import { AdminPageHeader, NoticeSnackbar, OneCSyncNote, SearchField } from '@admin/shared/ui';
import { Box, Card, Stack } from '@mui/material';
import { useState } from 'react';

import type { CreateUserPanelProps } from '../one-c-employees.routes';
import type { OneCEmployee, OneCEmployeeWithEmail } from '@admin/one-c-employees/model';
import type { ComponentType } from 'react';

interface OneCEmployeesPageProps {
  userEmails: readonly string[] | null;
  CreateUserPanel: ComponentType<CreateUserPanelProps>;
}

/** «Співробітники 1С»: the list as 1C sends it; an employee with an email can become an admin user. */
export function OneCEmployeesPage({ userEmails, CreateUserPanel }: OneCEmployeesPageProps) {
  const list = useGetOneCEmployeesQuery();
  const [search, setSearch] = useState('');
  const [chosen, setChosen] = useState<OneCEmployeeWithEmail | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const createUser = (employee: OneCEmployee) => {
    if (hasEmail(employee)) setChosen(employee);
  };
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={list.data ? <OneCSyncNote syncedAt={list.data.syncedAt} /> : undefined}
        title="Співробітники 1С"
      />
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <Box sx={{ maxWidth: 420, p: 2 }}>
          <SearchField fullWidth label="Пошук співробітника" onChange={setSearch} value={search} />
        </Box>
        <EmployeesDataGrid
          error={list.isError}
          loading={list.isLoading}
          onRetry={() => void list.refetch()}
          rows={filterEmployees(list.data?.items ?? [], search)}
          searching={Boolean(search.trim())}
          users={userEmails ? { userEmails, onCreateUser: createUser } : undefined}
        />
      </Card>
      {chosen && (
        <CreateUserPanel
          employee={chosen}
          key={chosen.id}
          onClose={() => setChosen(null)}
          onCreated={setNotice}
        />
      )}
      <NoticeSnackbar message={notice} onClose={() => setNotice(null)} />
    </Stack>
  );
}

export default OneCEmployeesPage;
