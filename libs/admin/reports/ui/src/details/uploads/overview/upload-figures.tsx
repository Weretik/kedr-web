import { Box, Link, Paper, Stack, Typography } from '@mui/material';

import { ChoiceCard } from '../../../components/cards/choice-card';

import type { UploadFigure, UploadHrefs } from '@admin/reports/model';

interface UploadFiguresProps {
  figures: readonly UploadFigure[];
  hrefs: UploadHrefs;
}

/**
 * The four cards of «Завантаження даних» in a 2×2 grid (spec admin/reports/003 R-36): a card that
 * needs an action is red, glows softly and leads to where it is fixed.
 */
export function UploadFigures({ figures, hrefs }: UploadFiguresProps) {
  if (figures.length === 0)
    return (
      <Paper sx={{ p: 3 }} variant="outlined">
        <Typography color="text.secondary" variant="body2">
          Ще немає жодного місяця.
        </Typography>
      </Paper>
    );
  return (
    <Box
      aria-label="Що завантажено"
      role="group"
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        height: '100%',
      }}
    >
      {figures.map((figure) => (
        <ChoiceCard
          attention={figure.tone === 'bad'}
          key={figure.label}
          label={figure.label}
          note={
            <Stack spacing={1}>
              <span>{figure.note}</span>
              {figure.link ? (
                <Link
                  href={hrefs[figure.link.to]}
                  sx={{ fontWeight: 700, alignSelf: 'flex-start' }}
                  underline="hover"
                >
                  {figure.link.label} →
                </Link>
              ) : null}
            </Stack>
          }
          tone={figure.tone}
          value={figure.value}
        />
      ))}
    </Box>
  );
}
