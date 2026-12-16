import { toggleSpecial } from '@admin/roles/model';
import { Checkbox, FormControlLabel, Stack, Typography } from '@mui/material';

import type { PermissionCatalog } from '@admin/roles/model';

interface SpecialActionsProps {
  catalog: PermissionCatalog;
  permissions: ReadonlySet<string>;
  /** Missing in the read-only panel: then only the actions the role has are listed. */
  onChange?: (permissions: ReadonlySet<string>) => void;
}

/** «Окремі дії»: rights outside the sections, such as the mobile app. */
export function SpecialActions({ catalog, onChange, permissions }: SpecialActionsProps) {
  const held = catalog.specials.filter((special) => permissions.has(special.code));
  return (
    <Stack spacing={0.5}>
      <Typography sx={{ fontWeight: 700 }} variant="subtitle2">
        Окремі дії
      </Typography>
      {onChange ? (
        catalog.specials.map((special) => (
          <FormControlLabel
            control={
              <Checkbox
                checked={permissions.has(special.code)}
                onChange={(event) =>
                  onChange(toggleSpecial(permissions, special.code, event.target.checked))
                }
                size="small"
              />
            }
            key={special.code}
            label={special.title}
          />
        ))
      ) : (
        <Typography color={held.length ? 'text.primary' : 'text.secondary'} variant="body2">
          {held.length ? held.map((special) => special.title).join(', ') : 'Немає'}
        </Typography>
      )}
    </Stack>
  );
}
