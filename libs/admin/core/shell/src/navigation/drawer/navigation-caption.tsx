import { Box, Typography } from '@mui/material';

import { sidebarColors } from './sidebar-colors';

/** A small caption inside an open block, above the first item of a section («Аналіз», «Дані»). */
export function NavigationCaption({ label }: { label: string }) {
  return (
    <Box component="li" sx={{ pb: 0.25, pl: 4, pt: 1 }}>
      <Typography
        component="span"
        sx={{
          color: sidebarColors.text,
          fontSize: '0.6875rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          opacity: 0.7,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}
