import { Chip } from '@mui/material';

import { softBlink } from '../motion/report-motion';

import type { StockTone } from '@admin/reports/model';

/** The palette color of a mark: red problem, amber warning, blue «під замовлення», green good. */
export const stockToneColor: Record<StockTone, string> = {
  bad: 'error.main',
  warn: 'warning.main',
  info: 'info.main',
  good: 'success.main',
  neutral: 'text.primary',
};

interface ToneChipProps {
  label: string;
  tone?: StockTone;
  /** Only a problem blinks (spec admin/reports/003 R-27). */
  blink?: boolean;
}

/** A soft tinted pill: «запас 13 міс», «наступна партія ≤ 40 шт», «розпродаж». */
export function ToneChip({ blink = false, label, tone = 'neutral' }: ToneChipProps) {
  return (
    <Chip
      label={label}
      size="small"
      sx={(theme) => {
        const palette = (theme.vars ?? theme).palette;
        const main = {
          bad: palette.error.main,
          warn: palette.warning.main,
          info: palette.info.main,
          good: palette.success.main,
          neutral: palette.text.secondary,
        }[tone];
        return {
          animation: blink ? `${softBlink} 1.6s ease-in-out infinite` : undefined,
          bgcolor: `color-mix(in srgb, ${main} 14%, transparent)`,
          color: main,
          fontWeight: 700,
          height: 'auto',
          maxWidth: '100%',
          '& .MuiChip-label': { py: 0.25, whiteSpace: 'normal' },
        };
      }}
    />
  );
}
