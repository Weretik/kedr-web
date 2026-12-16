import { toggleAction, toggleGroup } from '@admin/roles/model';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { PermissionGroupRows } from './permission-group-rows';

import type { PermissionCatalog } from '@admin/roles/model';

interface PermissionMatrixProps {
  catalog: PermissionCatalog;
  permissions: ReadonlySet<string>;
  /** Missing in the read-only panel. */
  onChange?: (permissions: ReadonlySet<string>) => void;
}

/** Sections by menu block with «Перегляд», «Редагування», «Видалення»; «—» where a section has no such action. */
export function PermissionMatrix({ catalog, onChange, permissions }: PermissionMatrixProps) {
  return (
    <TableContainer>
      <Table aria-label="Права за розділами" size="small">
        <TableHead>
          <TableRow>
            <TableCell>Розділ</TableCell>
            <TableCell align="center">Перегляд</TableCell>
            <TableCell align="center">Редагування</TableCell>
            <TableCell align="center">Видалення</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {catalog.groups.map((group) => (
            <PermissionGroupRows
              group={group}
              key={group.title}
              onToggleAction={
                onChange
                  ? (section, action, on) =>
                      onChange(toggleAction(permissions, section, action, on))
                  : undefined
              }
              onToggleGroup={
                onChange ? (on) => onChange(toggleGroup(permissions, group, on)) : undefined
              }
              permissions={permissions}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
