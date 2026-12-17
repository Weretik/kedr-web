import { matchVerdictLabels, nameDifference } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import type { CodeSuggestion, MatchVerdict } from '@admin/reports/model';

const verdictColor: Record<MatchVerdict, string> = {
  same: 'success.main',
  extra: 'warning.main',
  size: 'error.main',
  color: 'error.main',
};

/** The closest movement product: the words the sales name lacks are marked yellow (R-37). */
export function SuggestionCell({ name, suggestion }: { name: string; suggestion: CodeSuggestion }) {
  const { verdict, words } = nameDifference(name, suggestion.name);
  return (
    <Stack spacing={0.25} sx={{ maxWidth: 360 }}>
      <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
        {words.map((word, index) => (
          <Box
            component="span"
            key={`${word.text}-${index}`}
            sx={
              word.differs
                ? {
                    bgcolor: 'warning.light',
                    borderRadius: 0.5,
                    color: 'warning.contrastText',
                    px: 0.25,
                  }
                : undefined
            }
          >
            {word.text}
            {index < words.length - 1 ? ' ' : ''}
          </Box>
        ))}
      </Typography>
      <Typography color="text.secondary" variant="caption">
        код {suggestion.code}
        {verdict === 'same' ? null : (
          <Box component="span" sx={{ color: verdictColor[verdict], fontWeight: 700 }}>
            {` · ${matchVerdictLabels[verdict]}`}
          </Box>
        )}
      </Typography>
    </Stack>
  );
}
