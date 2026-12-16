import { Box, Stack, Typography } from '@mui/material';

import type { SummaryLine } from '@admin/reports/model';

/** «Головне за місяць» (concept B): each line a colored tag and one plain sentence. */
export function OverviewSummaryList({ lines }: { lines: readonly SummaryLine[] }) {
  if (lines.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Для висновків потрібен хоча б ще один завантажений місяць.
      </Typography>
    );

  return (
    <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {lines.map((line) => (
        <Box
          component="li"
          key={line.text}
          sx={{
            bgcolor: line.tone === 'good' ? 'success.light' : 'error.light',
            borderRadius: 2,
            display: 'flex',
            gap: 1.5,
            px: 2,
            py: 1.25,
          }}
        >
          <Typography
            color={line.tone === 'good' ? 'success.dark' : 'error.dark'}
            sx={{ flex: '0 0 auto', fontWeight: 800 }}
            variant="body2"
          >
            {line.tag}
          </Typography>
          <Typography variant="body2">{line.text}</Typography>
        </Box>
      ))}
    </Stack>
  );
}
