import { Box, Button, Stack, Typography } from '@mui/material';

import type { LatestUpload, UploadHrefs } from '@admin/reports/model';

const row = {
  alignItems: 'baseline',
  borderBottom: 1,
  borderColor: 'divider',
  display: 'flex',
  gap: 1,
  justifyContent: 'space-between',
  py: 0.5,
} as const;

/**
 * What the newest file stored, shown on «Деталі»: its months in two columns and «Усього», then
 * the remarks worth a look (spec admin/reports/003 R-36, concept 17).
 */
export function UploadDetailsList({ hrefs, latest }: { latest: LatestUpload; hrefs: UploadHrefs }) {
  return (
    <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, mt: 1, px: 1.5, py: 1 }}>
      <Box
        sx={{
          columnGap: 3,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        }}
      >
        {latest.details.map((item) => (
          <Box key={item.label} sx={row}>
            <Typography variant="body2">{item.label}</Typography>
            <Typography
              sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}
              variant="body2"
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>
      {latest.total ? (
        <Box sx={{ ...row, borderBottom: 0, flexWrap: 'wrap', pt: 1 }}>
          <Typography variant="body2">Усього</Typography>
          <Typography sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }} variant="body2">
            {latest.total}
          </Typography>
        </Box>
      ) : null}
      {latest.remarks.length || latest.link ? (
        <Stack spacing={1} sx={{ alignItems: 'flex-start', pt: 1 }}>
          {latest.remarks.map((remark) => (
            <Typography color="text.secondary" key={remark} variant="body2">
              {remark}
            </Typography>
          ))}
          {latest.link ? (
            <Button href={hrefs[latest.link.to]} size="small" variant="outlined">
              {latest.link.label} →
            </Button>
          ) : null}
        </Stack>
      ) : null}
    </Box>
  );
}
