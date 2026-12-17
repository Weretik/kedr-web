import { Box, Typography } from '@mui/material';

/** The green plate of a page without a period choice: «дані: 2025 + 2026», «останні 12 місяців». */
export function ToolbarPlate({ children }: { children: string }) {
  return (
    <Box
      sx={(theme) => ({
        bgcolor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 10%, transparent)`,
        border: 1,
        borderColor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 30%, transparent)`,
        borderRadius: 2,
        px: 1.5,
        py: 0.75,
      })}
    >
      <Typography component="span" sx={{ fontWeight: 700 }} variant="body2">
        {children}
      </Typography>
    </Box>
  );
}
