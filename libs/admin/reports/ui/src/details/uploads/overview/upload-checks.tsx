import { SectionCard } from '@admin/shared/ui';
import { Box, Button, Stack, Typography } from '@mui/material';

import { softBlink } from '../../../components/motion/report-motion';

import type { UploadCheck, UploadHrefs } from '@admin/reports/model';

interface UploadChecksProps {
  checks: readonly UploadCheck[];
  hrefs: UploadHrefs;
}

/**
 * «Що перевірити»: only what needs an action, a problem red and a warning amber, each with a short
 * reason and an optional button; the mark of a problem blinks (spec admin/reports/003 R-36).
 */
export function UploadChecks({ checks, hrefs }: UploadChecksProps) {
  return (
    <SectionCard sx={{ height: '100%' }} title="Що перевірити">
      <Typography color="text.secondary" sx={{ mt: -1.5 }} variant="body2">
        Лише те, що потребує дії.
      </Typography>
      {checks.length === 0 ? (
        <Typography color="text.secondary" variant="body2">
          Нічого перевіряти.
        </Typography>
      ) : (
        <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {checks.map((check) => (
            <Box
              component="li"
              key={check.title}
              sx={(theme) => {
                const palette = (theme.vars ?? theme).palette;
                const main = check.tone === 'bad' ? palette.error.main : palette.warning.main;
                return {
                  alignItems: 'flex-start',
                  bgcolor: `color-mix(in srgb, ${main} 12%, transparent)`,
                  borderRadius: 2,
                  display: 'flex',
                  gap: 1.5,
                  p: 1.5,
                };
              }}
            >
              <Typography
                aria-hidden
                color={check.tone === 'bad' ? 'error.main' : 'warning.main'}
                sx={{
                  animation:
                    check.tone === 'bad' ? `${softBlink} 1.6s ease-in-out infinite` : undefined,
                  fontWeight: 800,
                  width: 12,
                }}
              >
                {check.tone === 'bad' ? '!' : 'i'}
              </Typography>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700 }} variant="body2">
                  {check.title}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {check.text}
                </Typography>
              </Box>
              {check.link ? (
                <Button
                  href={hrefs[check.link.to]}
                  size="small"
                  sx={{ flexShrink: 0 }}
                  variant="outlined"
                >
                  {check.link.label} →
                </Button>
              ) : null}
            </Box>
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}
