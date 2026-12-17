import { formatMonthName, salesValue, valuesByMonth } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

import { ReportTableContainer } from './report-table-container';
import { SalesSparkline } from '../../components/charts/sales-sparkline';
import { ProductNameCell } from '../cells/product-name-cell';
import { SalesCell } from '../cells/sales-cell';

import type { DeviationMeasure, ProductSalesRow } from '@admin/reports/model';

interface SalesByMonthTableProps {
  /** The months of the chosen year, oldest first. */
  months: readonly string[];
  products: readonly ProductSalesRow[];
  measure: DeviationMeasure;
}

const unit = (measure: DeviationMeasure) => (measure === 'turnover' ? '$' : 'шт.');

/**
 * «Продажі по місяцях» (concept 2026-12-16): a row per product, one number per month of the chosen
 * year in the chosen measure, «Разом» for that year. No inner scroll: the page scrolls.
 */
export function SalesByMonthTable({ measure, months, products }: SalesByMonthTableProps) {
  return (
    // The admin theme caps table height for long lists; this one pages instead.
    <ReportTableContainer>
      <Table size="small" sx={{ '& td, & th': { px: 1 } }}>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Динаміка</TableCell>
            {months.map((month) => (
              <TableCell align="right" key={month}>
                {formatMonthName(month)}
              </TableCell>
            ))}
            <TableCell align="right">Разом, {unit(measure)}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => {
            const values = valuesByMonth(months, product.months, measure);
            return (
              <TableRow key={product.productKey}>
                <TableCell>
                  <ProductNameCell
                    code={product.productCode}
                    minWidth={200}
                    name={product.productName}
                  />
                </TableCell>
                <TableCell>
                  <SalesSparkline
                    label={`Динаміка продажів, ${unit(measure)}: ${product.productName}`}
                    values={values}
                  />
                </TableCell>
                {months.map((month) => {
                  const sales = product.months.find((item) => item.month === month);
                  return (
                    <SalesCell
                      key={month}
                      measure={measure}
                      value={
                        sales ? salesValue(sales.quantity, sales.turnover, measure) : undefined
                      }
                    />
                  );
                })}
                <SalesCell
                  measure={measure}
                  strong
                  value={values.reduce((sum, value) => sum + value, 0)}
                />
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
