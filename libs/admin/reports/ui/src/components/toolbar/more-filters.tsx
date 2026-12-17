import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Badge, Button, Popover, Stack, Typography } from '@mui/material';
import { useState } from 'react';

import type { ReactNode } from 'react';

interface MoreFiltersProps {
  /** The rarely changed settings, shown in the popover. */
  children: ReactNode;
  /** True when a setting differs from the usual one: a green dot on the button. */
  changed: boolean;
  onReset: () => void;
}

/** «Ще ▾»: the rare settings of a report hidden under one button (owner 2026-12-17). */
export function MoreFilters({ changed, children, onReset }: MoreFiltersProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  return (
    <>
      <Badge color="primary" invisible={!changed} variant="dot">
        <Button
          aria-expanded={anchor !== null}
          endIcon={<ArrowDropDownIcon />}
          onClick={(event) => setAnchor(event.currentTarget)}
          variant="outlined"
        >
          Ще
        </Button>
      </Badge>
      <Popover
        anchorEl={anchor}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        onClose={() => setAnchor(null)}
        open={anchor !== null}
        slotProps={{ paper: { sx: { borderRadius: 4, mt: 1, p: 2.5, width: 340 } } }}
      >
        <Stack spacing={2.5}>
          <Typography sx={{ fontWeight: 800 }}>Ще налаштування</Typography>
          {children}
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Button onClick={onReset}>Скинути</Button>
            <Button onClick={() => setAnchor(null)} variant="contained">
              Готово
            </Button>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
}
