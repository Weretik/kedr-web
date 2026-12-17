import {
  coverTone,
  formatCover,
  formatDollars,
  formatPerMonth,
  formatPieces,
  shortMonthYear,
} from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { stockToneColor } from '../../../components/cards/tone-chip';

import type { StockProduct } from '@admin/reports/model';

function Figure({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <Box sx={{ minWidth: 140 }}>
      <Typography color="text.secondary" variant="caption">
        {label}
      </Typography>
      <Typography
        sx={{ color, fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
        variant="h6"
      >
        {value}
      </Typography>
    </Box>
  );
}

/** Stock, sales per month, how long it lasts and the last sale and batch (spec R-34). */
export function ProductStockFigures({ product }: { product: StockProduct }) {
  const tone = coverTone(product.coverMonths);
  return (
    <Stack direction="row" sx={{ columnGap: 3, flexWrap: 'wrap', rowGap: 1.5 }}>
      <Figure label="Залишок" value={formatPieces(product.stock)} />
      <Figure label="За ціною продажу" value={formatDollars(product.dollars)} />
      <Figure label="Продаємо зазвичай (медіана)" value={formatPerMonth(product.median)} />
      <Figure label="Середнє" value={formatPerMonth(product.average)} />
      <Figure
        color={tone === 'good' ? undefined : stockToneColor[tone]}
        label="Вистачить на"
        value={formatCover(product.coverMonths)}
      />
      <Figure
        label="Останній продаж"
        value={product.lastSale ? shortMonthYear(product.lastSale) : 'не було'}
      />
      {product.lastBatch ? (
        <Figure
          label={`Остання партія · ${shortMonthYear(product.lastBatch.month)}`}
          value={formatPieces(product.lastBatch.quantity)}
        />
      ) : null}
    </Stack>
  );
}
