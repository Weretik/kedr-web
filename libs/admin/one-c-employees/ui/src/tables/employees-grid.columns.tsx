import { userCreation } from '@admin/one-c-employees/model';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import { Box, Button } from '@mui/material';

import type { OneCEmployee } from '@admin/one-c-employees/model';
import type { GridColDef } from '@mui/x-data-grid';

export interface EmployeeUserActions {
  /** Emails that admin users already have. */
  userEmails: readonly string[];
  onCreateUser: (employee: OneCEmployee) => void;
}

const fixed = { filterable: false, disableColumnMenu: true } as const;
const quiet = (text: string) => (
  <Box component="span" sx={{ color: 'text.disabled' }}>
    {text}
  </Box>
);

function UserCell({
  employee,
  userEmails,
  onCreateUser,
}: EmployeeUserActions & { employee: OneCEmployee }) {
  const creation = userCreation(employee, userEmails);
  if (creation === 'noEmail') return quiet('Немає email');
  if (creation === 'exists') return quiet('Вже є користувачем');
  return (
    <Button
      aria-label={`Створити користувача з ${employee.name}`}
      onClick={() => onCreateUser(employee)}
      size="small"
      startIcon={<PersonAddOutlinedIcon />}
    >
      Створити користувача
    </Button>
  );
}

/** What 1C sends, plus «Користувач» for a role that may add admin users. */
export function employeesGridColumns(users?: EmployeeUserActions): GridColDef<OneCEmployee>[] {
  const columns: GridColDef<OneCEmployee>[] = [
    {
      ...fixed,
      field: 'name',
      flex: 1,
      headerName: 'Співробітник',
      minWidth: 200,
      renderCell: ({ row }) => (
        <Box component="span" sx={{ fontWeight: 600 }}>
          {row.name}
        </Box>
      ),
    },
    { ...fixed, field: 'id', flex: 0.7, headerName: 'Код 1С', minWidth: 140 },
    {
      ...fixed,
      field: 'phone',
      flex: 0.7,
      headerName: 'Телефон',
      minWidth: 150,
      renderCell: ({ row }) => row.phone || quiet('—'),
    },
    {
      ...fixed,
      field: 'email',
      flex: 1,
      headerName: 'Email',
      minWidth: 200,
      renderCell: ({ row }) => row.email || quiet('—'),
    },
  ];
  if (users)
    columns.push({
      ...fixed,
      field: 'user',
      headerName: 'Користувач',
      sortable: false,
      width: 230,
      renderCell: ({ row }) => <UserCell employee={row} {...users} />,
    });
  return columns;
}
