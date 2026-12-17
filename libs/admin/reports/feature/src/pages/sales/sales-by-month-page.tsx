import { Appear, SalesByMonthTable, YearSalesChart } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack, TablePagination, Typography } from '@mui/material';

import { SalesFilters } from '../../components/sales-data/sales-filters';
import { salesPageSizes, useSalesByMonth } from '../../hooks/sales/use-sales-by-month';

/** «Продажі по місяцях» (concept 2026-12-16): the year next to last year, then every product. */
export function SalesByMonthPage() {
  const view = useSalesByMonth();
  const { data, isError, isFetching, refetch } = view.sales;
  const fading = { opacity: isFetching ? 0.6 : 1, transition: 'opacity 200ms' };

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Продажі по місяцях" />
      <SalesFilters
        buyer={view.buyer}
        buyerOptions={view.buyerOptions}
        buyerSearch={view.buyerSearch}
        buyersLoading={view.buyersLoading}
        measure={view.measure}
        onBuyerChange={view.changeBuyer}
        onBuyerSearchChange={view.setBuyerSearch}
        onMeasureChange={view.setMeasure}
        onProductChange={view.changeProduct}
        onYearChange={view.setYear}
        product={view.product}
        year={view.year}
        years={view.years}
      />
      {isError ? (
        <Alert action={<Button onClick={() => refetch()}>Повторити</Button>} severity="error">
          Не вдалося завантажити продажі.
        </Alert>
      ) : !data ? (
        <Skeleton height={320} variant="rounded" />
      ) : data.months.length === 0 ? (
        <Alert severity="info">
          Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
        </Alert>
      ) : (
        <>
          {data.monthTotals.length > 0 ? (
            <Appear key={`chart-${view.year}-${view.measure}`}>
              <SectionCard
                title={
                  view.measure === 'turnover' ? 'Оборот по місяцях, $' : 'Кількість по місяцях, шт.'
                }
                sx={fading}
              >
                <YearSalesChart data={view.chart} measure={view.measure} year={view.year} />
              </SectionCard>
            </Appear>
          ) : null}
          <Appear order={1}>
            <SectionCard title={`Товарів: ${data.totalProducts}`} sx={fading}>
              {data.products.length === 0 ? (
                <Typography color="textSecondary" variant="body2">
                  За цим фільтром продажів немає.
                </Typography>
              ) : (
                <Appear
                  key={`${view.year}-${view.measure}-${view.page}-${data.products[0]?.productKey}`}
                >
                  <SalesByMonthTable
                    measure={view.measure}
                    months={view.yearMonths}
                    products={data.products}
                  />
                </Appear>
              )}
              <TablePagination
                component="div"
                count={data.totalProducts}
                onPageChange={(_event, page) => view.setPage(page + 1)}
                onRowsPerPageChange={(event) => view.changePageSize(Number(event.target.value))}
                page={view.page - 1}
                rowsPerPage={view.pageSize}
                rowsPerPageOptions={[...salesPageSizes]}
              />
            </SectionCard>
          </Appear>
        </>
      )}
    </Stack>
  );
}
