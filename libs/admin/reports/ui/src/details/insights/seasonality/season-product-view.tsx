import { seasonMonthLabels, seasonSentence } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { growBar, reportEase } from '../../../components/motion/report-motion';

import type { SeasonalProduct } from '@admin/reports/model';

const barsHeight = 180;
const times = (value: number) => `×${value.toFixed(1).replace('.', ',')}`;

/**
 * The chosen product (variant B): in words until when to buy and why, then twelve bars «×N» against
 * a usual month (the dashed yellow ×1); the peak months green. The bars grow once.
 */
export function SeasonProductView({ product }: { product: SeasonalProduct }) {
  const colors = useChartColors();
  const text = seasonSentence(product);
  const top = Math.max(1.2, ...product.index);
  const heightOf = (value: number) => (value / top) * barsHeight;
  const inPeak = (month: number) => month >= product.peakFrom && month <= product.peakTo;

  return (
    <Stack spacing={2}>
      <Typography sx={{ fontWeight: 800 }} variant="h6">
        {product.name}
      </Typography>
      <Box
        sx={(theme) => ({
          bgcolor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.warning.main} 12%, transparent)`,
          borderRadius: 3,
          px: 2,
          py: 1.5,
        })}
      >
        <Typography>
          <b>{text.buy}</b> {text.why}
        </Typography>
      </Box>
      <Typography color="text.secondary" variant="body2">
        Продажі місяця проти звичайного (×1 — звичайний місяць)
      </Typography>
      <Box sx={{ position: 'relative' }}>
        <Box
          aria-hidden
          sx={{
            borderTop: `2px dashed ${colors.usual}`,
            bottom: `calc(${heightOf(1)}px + 26px)`,
            left: 0,
            position: 'absolute',
            right: 0,
          }}
        />
        <Box
          role="img"
          aria-label={`Сезон «${product.name}»`}
          sx={{ display: 'grid', gap: 0.5, gridTemplateColumns: 'repeat(12, 1fr)' }}
        >
          {product.index.map((value, index) => {
            const month = index + 1;
            const fill = inPeak(month) ? colors.main : value >= 1 ? colors.pale : colors.track;
            return (
              <Stack key={seasonMonthLabels[index]} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    alignItems: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    height: barsHeight + 20,
                    justifyContent: 'flex-end',
                  }}
                >
                  <Typography
                    sx={{
                      color: inPeak(month) ? 'primary.main' : 'text.secondary',
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    {times(value)}
                  </Typography>
                  <Box
                    sx={{
                      animation: `${growBar} 700ms ${reportEase} ${index * 40}ms both`,
                      bgcolor: fill,
                      borderRadius: '6px 6px 2px 2px',
                      height: heightOf(value),
                      transformOrigin: 'bottom',
                      width: '70%',
                    }}
                  />
                </Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 700, mt: 0.75 }}>
                  {seasonMonthLabels[index]}
                </Typography>
              </Stack>
            );
          })}
        </Box>
      </Box>
    </Stack>
  );
}
