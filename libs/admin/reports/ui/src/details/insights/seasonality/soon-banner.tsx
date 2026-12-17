import { soonHint, soonTitle } from '@admin/reports/model';
import { Box, Button, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useState } from 'react';

import type { SeasonalProduct } from '@admin/reports/model';

interface SoonBannerProps {
  soon: readonly SeasonalProduct[];
  /** All soon products; the answer holds at most 12 of them. */
  total: number;
  /** Pills shown before «Ще N». */
  initial?: number;
}

/** «Скоро сезон — закупити до <місяць>» with the products whose peak comes next (concept 4-season). */
export function SoonBanner({ initial = 3, soon, total }: SoonBannerProps) {
  const [all, setAll] = useState(false);
  const shown = all ? soon : soon.slice(0, initial);
  const more = total - shown.length;

  return (
    <Box
      component="section"
      aria-label="Скоро сезон"
      sx={(theme) => ({
        bgcolor: alpha(theme.palette.primary.main, 0.06),
        border: 2,
        borderColor: 'primary.main',
        borderRadius: 3,
        px: 3,
        py: 2.5,
      })}
    >
      <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
        <Typography component="h2" sx={{ fontWeight: 700, mr: 1 }} variant="subtitle1">
          {soonTitle(soon)}:
        </Typography>
        {shown.map((product) => (
          <Box
            key={product.key}
            sx={{
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              px: 1.5,
              py: 0.75,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 600 }} variant="body2">
              {product.name}
            </Typography>
            <Typography color="textSecondary" component="span" sx={{ ml: 1 }} variant="caption">
              {soonHint(product)}
            </Typography>
          </Box>
        ))}
        {more > 0 && !all ? (
          <Button onClick={() => setAll(true)} size="small" variant="outlined">
            Ще {more}
          </Button>
        ) : null}
      </Stack>
    </Box>
  );
}
