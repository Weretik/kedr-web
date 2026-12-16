import { MonthTurnoverChart, SalesByMonthTable } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Alert, Button, Pagination, Skeleton, Stack, Typography } from '@mui/material';

import { SalesFilters } from '../components/sales-data/sales-filters';
import { salesPageSize, useSalesByMonth } from '../hooks/sales/use-sales-by-month';

/** «Продажі по місяцях»: quantity and turnover of each product by month (spec reports/001 R-5). */
export function SalesByMonthPage() {
  const view = useSalesByMonth();
  const { data, isError, isFetching, refetch } = view.sales;
  const pages = data ? Math.ceil(data.totalProducts / salesPageSize) : 0;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Продажі по місяцях" />
      <SalesFilters
        buyer={view.buyer}
        buyerOptions={view.buyerOptions}
        buyerSearch={view.buyerSearch}
        buyersLoading={view.buyersLoading}
        onBuyerChange={view.changeBuyer}
        onBuyerSearchChange={view.setBuyerSearch}
        onProductChange={view.changeProduct}
        product={view.product}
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
            <SectionCard title="Оборот по місяцях" sx={{ opacity: isFetching ? 0.6 : 1 }}>
              <MonthTurnoverChart months={data.months} totals={data.monthTotals} />
            </SectionCard>
          ) : null}
          <SectionCard
            title={`Товарів: ${data.totalProducts}`}
            sx={{ opacity: isFetching ? 0.6 : 1 }}
          >
            {data.products.length === 0 ? (
              <Typography color="text.secondary" variant="body2">
                За цим фільтром продажів немає.
              </Typography>
            ) : (
              <SalesByMonthTable months={data.months} products={data.products} />
            )}
            {pages > 1 ? (
              <Pagination
                count={pages}
                onChange={(_event, value) => view.setPage(value)}
                page={view.page}
                sx={{ mt: 2 }}
              />
            ) : null}
          </SectionCard>
        </>
      )}
    </Stack>
  );
}
