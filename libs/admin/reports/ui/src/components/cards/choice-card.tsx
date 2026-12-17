import { Card, CardActionArea } from '@mui/material';

import { FigureCardContent } from './figure-card';
import { softGlow } from '../motion/report-motion';

import type { FigureCardContentProps, FigureTone } from './figure-card';

export type ChoiceTone = FigureTone;

interface ChoiceCardProps extends Omit<FigureCardContentProps, 'value'> {
  value: string;
  /** The card that filters the table: a 2px primary border, no fill. */
  selected?: boolean;
  onSelect?: () => void;
  /** A problem the owner should see: the frame glows softly (spec admin/reports/003 R-27). */
  attention?: boolean;
}

/** The standard figure card that, when clicked, chooses the rows of the table below. */
export function ChoiceCard({
  attention = false,
  onSelect,
  selected = false,
  ...content
}: ChoiceCardProps) {
  const body = <FigureCardContent {...content} />;

  return (
    <Card
      sx={(theme) => {
        const palette = (theme.vars ?? theme).palette;
        return {
          borderColor: selected ? 'primary.main' : 'divider',
          // The second pixel is inset, so the selected card keeps its size.
          boxShadow: selected ? `inset 0 0 0 1px ${palette.primary.main}` : 'none',
          height: '100%',
          transition: theme.transitions.create(['border-color', 'box-shadow']),
          ...(attention &&
            !selected && {
              '--glow-color': `color-mix(in srgb, ${palette.error.main} 30%, transparent)`,
              animation: `${softGlow} 2.4s ease-in-out infinite`,
            }),
        };
      }}
      variant="outlined"
    >
      {onSelect ? (
        <CardActionArea aria-pressed={selected} onClick={onSelect} sx={{ height: '100%' }}>
          {body}
        </CardActionArea>
      ) : (
        body
      )}
    </Card>
  );
}
