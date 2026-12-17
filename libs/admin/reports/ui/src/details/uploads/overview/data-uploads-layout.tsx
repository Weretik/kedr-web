import { SectionCard } from '@admin/shared/ui';
import { Box, Stack, Typography } from '@mui/material';

import { LatestUploadLine } from './latest-upload-line';
import { UploadChecks } from './upload-checks';
import { UploadFigures } from './upload-figures';
import { Appear } from '../../../components/motion/appear';
import { ReportToolbar } from '../../../components/toolbar/report-toolbar';
import { ToolbarPlate } from '../../../components/toolbar/toolbar-plate';

import type { LatestUpload, UploadCheck, UploadFigure, UploadHrefs } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface DataUploadsLayoutProps {
  /** «Продажі | Рух товарів», the first control of the one panel. */
  switcher: ReactNode;
  /** «24 місяці · січ 2025 – гру 2026»; none before the first month. */
  plate: string | null;
  /** Errors of sending and of reading the uploads. */
  notices?: ReactNode;
  uploadTitle: string;
  /** The file card; hidden for a viewer without edit rights. */
  upload: ReactNode;
  latest: LatestUpload | null;
  /** The loading or error state of the months: shown instead of the month blocks. */
  monthsState: ReactNode;
  figures: readonly UploadFigure[];
  checks: readonly UploadCheck[];
  hrefs: UploadHrefs;
  chartTitle: string;
  chartCaption?: string;
  chart: ReactNode;
  table: ReactNode;
}

const columns = (template: string) =>
  ({
    alignItems: 'stretch',
    display: 'grid',
    gap: 3,
    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: template },
  }) as const;

/**
 * One layout for both tabs of «Завантаження даних» (spec admin/reports/003 R-36, concept 15–17):
 * the panel with the plate; the file and four cards; the chart and «Що перевірити»; the months.
 * Each block rises in once; only problems blink.
 */
export function DataUploadsLayout(props: DataUploadsLayoutProps) {
  const { chart, chartCaption, checks, figures, hrefs, monthsState, plate } = props;
  return (
    <Stack spacing={3}>
      <ReportToolbar plate={plate ? <ToolbarPlate>{plate}</ToolbarPlate> : undefined}>
        {props.switcher}
      </ReportToolbar>
      {props.notices}
      <Box sx={columns('minmax(0, 1fr) minmax(0, 2fr)')}>
        <Appear sx={{ minWidth: 0 }}>
          <SectionCard sx={{ height: '100%' }} title={props.uploadTitle}>
            {props.upload}
            <LatestUploadLine hrefs={hrefs} latest={props.latest} />
          </SectionCard>
        </Appear>
        <Appear order={1} sx={{ minWidth: 0 }}>
          {monthsState ?? <UploadFigures figures={figures} hrefs={hrefs} />}
        </Appear>
      </Box>
      {monthsState ? null : (
        <>
          <Box sx={columns('minmax(0, 2fr) minmax(0, 1fr)')}>
            <Appear order={2} sx={{ minWidth: 0 }}>
              <SectionCard sx={{ height: '100%' }} title={props.chartTitle}>
                {chartCaption ? (
                  <Typography color="text.secondary" sx={{ mt: -1.5 }} variant="body2">
                    {chartCaption}
                  </Typography>
                ) : null}
                {chart}
              </SectionCard>
            </Appear>
            <Appear order={3} sx={{ minWidth: 0 }}>
              <UploadChecks checks={checks} hrefs={hrefs} />
            </Appear>
          </Box>
          <Appear order={4}>
            <SectionCard title="Що завантажилось по місяцях">
              <Typography color="text.secondary" sx={{ mt: -1.5 }} variant="body2">
                Новіші зверху. Червоним — що варто перевірити.
              </Typography>
              {props.table}
            </SectionCard>
          </Appear>
        </>
      )}
    </Stack>
  );
}
