import { coverTone, formatCover, formatDollars, formatProducts } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { stockToneColor, ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { MiniBars } from '../../../components/stock-charts/mini-bars';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { TurnoverGroup } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** «Групи»: the cover trend over the window, the last bar colored; only problems get an action (R-32). */
export function TurnoverTable({
  groups,
  trendLabel,
}: {
  groups: readonly TurnoverGroup[];
  trendLabel: string;
}) {
  const colors = useChartColors();
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Група</TableCell>
            <TableCell align="right">На складі</TableCell>
            <TableCell align="right">Продаємо за місяць</TableCell>
            <TableCell align="right">Вистачить на</TableCell>
            <TableCell>Тренд</TableCell>
            <TableCell>Що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {groups.map((group) => {
            const tone = coverTone(group.coverMonths);
            const last = group.trend.length - 1;
            return (
              <TableRow key={group.group}>
                <TableCell>
                  <Typography sx={{ fontWeight: 600 }} variant="body2">
                    {group.group}
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    {formatProducts(group.products)}
                  </Typography>
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
                  {formatDollars(group.stockDollars)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatDollars(group.salesPerMonth)}
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    ...numberCell,
                    color: tone === 'good' ? 'text.primary' : stockToneColor[tone],
                    fontWeight: 700,
                  }}
                >
                  {formatCover(group.coverMonths)}
                </TableCell>
                <TableCell>
                  <MiniBars
                    colorOf={(_value, index) =>
                      index === last ? (tone === 'bad' ? colors.bad : colors.warn) : colors.muted
                    }
                    emptyColor={colors.track}
                    label={`Оборотність «${group.group}» ${trendLabel}`}
                    values={group.trend}
                  />
                  <Typography color="text.secondary" variant="caption">
                    {trendLabel}
                  </Typography>
                </TableCell>
                <TableCell>
                  {tone === 'bad' ? (
                    <ToneChip label="не закуповувати, розпродавати" tone="bad" />
                  ) : null}
                  {tone === 'warn' ? <ToneChip label="менші партії" tone="warn" /> : null}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
