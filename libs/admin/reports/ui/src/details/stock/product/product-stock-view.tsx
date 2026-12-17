import { productNote, productRecommendation, stockEndTitle } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Alert, AlertTitle, Stack, Typography } from '@mui/material';

import { ProductBuyers } from './product-buyers';
import { ProductStockChart } from './product-stock-chart';
import { ProductStockFigures } from './product-stock-figures';
import { Appear } from '../../../components/motion/appear';

import type { StockProduct } from '@admin/reports/model';
import type { ReactNode } from 'react';

const severity = { bad: 'error', warn: 'warning', info: 'info', good: 'success' } as const;

interface ProductStockViewProps {
  product: StockProduct;
  /** Links or buttons beside the title: «Відкрити в Залежах». */
  action?: ReactNode;
}

/**
 * The block «Склад» of a product (spec admin/reports/003 R-34): a note only when there is a problem;
 * it rises in once like the «Звіти» blocks.
 */
export function ProductStockView({ action, product }: ProductStockViewProps) {
  const note = productNote(product);
  const title = `Склад ${stockEndTitle(product.month)}`;
  return (
    <Appear>
      <SectionCard action={action} title={title}>
        <Stack spacing={2}>
          <ProductStockFigures product={product} />
          {note ? (
            <Alert severity={note.tone === 'neutral' ? 'info' : severity[note.tone]}>
              <AlertTitle>{note.title}</AlertTitle>
              {note.text}
            </Alert>
          ) : null}
          <ProductStockChart
            label={`Продажі та залишок ${product.name}, 24 місяці`}
            product={product}
          />
          <Typography sx={{ fontWeight: 600 }} variant="body2">
            {productRecommendation(product)}
          </Typography>
          <Typography variant="subtitle2">Хто купує · 24 місяці</Typography>
          <ProductBuyers buyers={product.buyers} />
        </Stack>
      </SectionCard>
    </Appear>
  );
}
