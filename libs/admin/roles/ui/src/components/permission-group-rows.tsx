import { groupState, groupSummary, permissionActions, permissionCode } from '@admin/roles/model';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Checkbox, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { useState } from 'react';

import type { PermissionAction, PermissionGroup } from '@admin/roles/model';

const actionNames: Record<PermissionAction, string> = {
  view: 'перегляд',
  edit: 'редагування',
  delete: 'видалення',
};

interface PermissionGroupRowsProps {
  group: PermissionGroup;
  permissions: ReadonlySet<string>;
  /** Missing in the read-only panel: then a cell shows ✓ or nothing. */
  onToggleAction?: (section: string, action: PermissionAction, on: boolean) => void;
  onToggleGroup?: (on: boolean) => void;
}

/** One menu block: a heading row with its summary (and the whole-block checkbox), then its sections. */
export function PermissionGroupRows({
  group,
  onToggleAction,
  onToggleGroup,
  permissions,
}: PermissionGroupRowsProps) {
  const [open, setOpen] = useState(Boolean(onToggleAction));
  const state = groupState(permissions, group);
  return (
    <>
      <TableRow sx={{ bgcolor: 'action.hover' }}>
        <TableCell colSpan={4} sx={{ py: 0.5 }}>
          <IconButton
            aria-expanded={open}
            aria-label={`${open ? 'Згорнути' : 'Розгорнути'} ${group.title}`}
            onClick={() => setOpen(!open)}
            size="small"
          >
            {open ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
          </IconButton>
          {onToggleGroup && (
            <Checkbox
              checked={state === 'all'}
              indeterminate={state === 'some'}
              onChange={(event) => onToggleGroup(event.target.checked)}
              size="small"
              slotProps={{ input: { 'aria-label': `Усі права: ${group.title}` } }}
            />
          )}
          <Typography component="span" sx={{ fontWeight: 700 }} variant="body2">
            {group.title}
          </Typography>
          <Typography color="text.secondary" component="span" sx={{ ml: 1 }} variant="caption">
            {groupSummary(permissions, group)}
          </Typography>
        </TableCell>
      </TableRow>
      {open &&
        group.sections.map((section) => (
          <TableRow key={section.code}>
            <TableCell sx={{ pl: 4 }}>{section.title}</TableCell>
            {permissionActions.map((action) => {
              const has = permissions.has(permissionCode(section.code, action));
              if (!section.actions.includes(action))
                return (
                  <TableCell align="center" key={action} sx={{ color: 'text.disabled' }}>
                    —
                  </TableCell>
                );
              return (
                <TableCell align="center" key={action} padding="checkbox">
                  {onToggleAction ? (
                    <Checkbox
                      checked={has}
                      onChange={(event) =>
                        onToggleAction(section.code, action, event.target.checked)
                      }
                      size="small"
                      slotProps={{
                        input: { 'aria-label': `${section.title}: ${actionNames[action]}` },
                      }}
                    />
                  ) : (
                    <span aria-label={has ? actionNames[action] : undefined}>{has ? '✓' : ''}</span>
                  )}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
    </>
  );
}
