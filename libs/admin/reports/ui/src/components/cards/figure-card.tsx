import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';

import type { ReactNode } from 'react';

export type FigureTone = 'good' | 'bad' | 'warn' | 'info' | 'neutral';

export interface FigureCardContentProps {
  /** The card name, small and grey; a class square may stand before it. */
  label: ReactNode;
  /** The small count chip, «214 товарів». */
  chip?: string;
  /** The bold figure, «+96 210 $». */
  value: ReactNode;
  /** Colour only where the figure means good or bad (R-24). */
  tone?: FigureTone;
  note?: ReactNode;
  /** Lines under the figure, such as comparisons. */
  children?: ReactNode;
}

const toneColor = {
  good: 'success.main',
  bad: 'error.main',
  warn: 'warning.main',
  info: 'info.main',
  neutral: 'text.primary',
} as const;

/** The inside of the one figure card of «Звіти»: grey name, bold figure, grey note. */
export function FigureCardContent({
  children,
  chip,
  label,
  note,
  tone = 'neutral',
  value,
}: FigureCardContentProps) {
  return (
    <CardContent>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography
          color="text.secondary"
          component="div"
          sx={{ alignItems: 'center', display: 'flex', gap: 1 }}
          variant="subtitle2"
        >
          {label}
        </Typography>
        {chip ? <Chip label={chip} size="small" sx={{ fontWeight: 700 }} /> : null}
      </Stack>
      <Typography
        color={toneColor[tone]}
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800, mt: 1, whiteSpace: 'nowrap' }}
        variant="h5"
      >
        {value}
      </Typography>
      {note ? (
        <Typography color="text.secondary" component="div" variant="body2">
          {note}
        </Typography>
      ) : null}
      {children}
    </CardContent>
  );
}

/**
 * The standard figure card of «Звіти» (owner 2026-12-17): a plain outlined card with the theme
 * radius and a 1px divider border, no tinted fill and no coloured frame.
 */
export function FigureCard(props: FigureCardContentProps) {
  return (
    <Card sx={{ height: '100%' }} variant="outlined">
      <FigureCardContent {...props} />
    </Card>
  );
}
