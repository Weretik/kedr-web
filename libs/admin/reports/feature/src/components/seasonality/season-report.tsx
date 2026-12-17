import { Appear, SeasonCards, SeasonProductView, SeasonTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Box, Typography } from '@mui/material';
import { useState } from 'react';

import { InsightPagination } from '../insights/insight-pagination';

import type { Seasonality, SeasonView } from '@admin/reports/model';

interface SeasonReportProps {
  report: Seasonality;
  view: SeasonView;
  fetching: boolean;
  searching: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

/**
 * Variant B (owner 2026-12-17): four cards with the answer, then the products on the left and the
 * season of the chosen one on the right, in words and bars.
 */
export function SeasonReport(props: SeasonReportProps) {
  const { report } = props;
  const [chosen, setChosen] = useState<string | null>(null);
  const soonKeys = new Set(report.soon.map((product) => product.key));
  const product = report.items.find((item) => item.key === chosen) ?? report.items[0] ?? null;
  const fading = { opacity: props.fetching ? 0.6 : 1, transition: 'opacity 200ms' };

  return (
    <>
      <Appear>
        <SeasonCards now={new Date()} report={report} />
      </Appear>
      <Appear order={1}>
        <Box
          sx={{
            alignItems: 'start',
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
          }}
        >
          <SectionCard
            sx={fading}
            title={`${props.view === 'seasonal' ? 'Сезонні товари' : 'Усі товари'}: ${report.total}`}
          >
            <Typography color="text.secondary" variant="body2">
              Натисніть товар — праворуч його сезон. Зелений квадратик — сильний місяць.
            </Typography>
            <SeasonTable
              emptyText={props.searching ? 'Нічого не знайдено.' : 'Сезонних товарів немає.'}
              onSelect={(row) => setChosen(row.key)}
              rows={report.items}
              selected={product?.key ?? null}
              soonKeys={soonKeys}
            />
            <InsightPagination
              onPageChange={props.onPageChange}
              onPageSizeChange={props.onPageSizeChange}
              page={props.page}
              pageSize={props.pageSize}
              total={report.total}
            />
          </SectionCard>
          {product ? (
            <SectionCard title="Сезон товару">
              <Appear key={product.key}>
                <SeasonProductView product={product} />
              </Appear>
            </SectionCard>
          ) : null}
        </Box>
      </Appear>
    </>
  );
}
