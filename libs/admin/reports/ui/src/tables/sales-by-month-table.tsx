import { formatShortMonth, quantityByMonth } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { ProductNameCell } from './product-name-cell';
import { SalesCell } from './sales-cell';
import { SalesSparkline } from '../components/sales-sparkline';

import type { ProductSalesRow } from '@admin/reports/model';

interface SalesByMonthTableProps {
  /** Every stored month, oldest first. */
  months: readonly string[];
  products: readonly ProductSalesRow[];
}

/** «Продажі по місяцях»: a row per product, quantity over turnover in each month, total at the end. */
export function SalesByMonthTable({ months, products }: SalesByMonthTableProps) {
  return (
    <TableContainer>
      <Table size="small" sx={{ minWidth: 560 + months.length * 120 }}>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Динаміка, шт.</TableCell>
            {months.map((month) => (
              <TableCell align="right" key={month}>
                {formatShortMonth(month)}
              </TableCell>
            ))}
            <TableCell align="right">Разом</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.productKey}>
              <TableCell>
                <ProductNameCell code={product.productCode} name={product.productName} />
              </TableCell>
              <TableCell>
                <SalesSparkline
                  label={`Динаміка продажів, шт.: ${product.productName}`}
                  values={quantityByMonth(months, product.months)}
                />
              </TableCell>
              {months.map((month) => (
                <SalesCell key={month} {...product.months.find((sales) => sales.month === month)} />
              ))}
              <SalesCell quantity={product.totalQuantity} turnover={product.totalTurnover} />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
