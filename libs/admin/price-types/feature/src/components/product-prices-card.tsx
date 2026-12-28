import { useGetProductPricesQuery } from '@admin/price-types/data-access';
import { PriceColumns } from '@admin/price-types/ui';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Stack, Typography } from '@mui/material';

/** «Ціни» of the product card: every price type of the product, each in its currency. */
export function ProductPricesCard({ productId }: { productId: number }) {
  const query = useGetProductPricesQuery(productId);
  return (
    <SectionCard title="Ціни">
      {query.isLoading ? (
        <Stack aria-label="Завантажуємо ціни…">
          <Skeleton variant="text" />
          <Skeleton variant="text" width="70%" />
        </Stack>
      ) : query.isError ? (
        <Alert
          action={<Button onClick={() => void query.refetch()}>Повторити</Button>}
          severity="error"
        >
          Не вдалося завантажити ціни.
        </Alert>
      ) : query.data?.length ? (
        <PriceColumns prices={query.data} />
      ) : (
        <Typography color="text.secondary" variant="body2">
          Цін на цей товар з 1С немає.
        </Typography>
      )}
    </SectionCard>
  );
}
