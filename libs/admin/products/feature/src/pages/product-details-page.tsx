import { useGetAdminProductDetailsQuery } from '@admin/products/data-access';
import { ProductDetailsContent } from '@admin/products/ui';
import { CanEdit } from '@admin/shared/access';
import { appConfig } from '@admin/shared/config';
import { AdminDetailHeader, NoticeSnackbar, PageLoader, PublicAddressCard } from '@admin/shared/ui';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Alert, Button, Stack } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { ProductEditPanel } from '../components/editing/product-edit-panel';
import { addProductFeedback } from '../model/add-product-feedback';

import type { AddProductFeedback } from '../model/add-product-feedback';
import type { AddProductResult } from '../products.routes';
import type { ReactNode } from 'react';

const photoStorageUrl = 'https://images-kedr.cdn.express/~/o/products';
const publicPathPrefix = '/uk/product/';

/** Read-only product page; «Редагувати» opens the edit panel with photos and the address. */
export function ProductDetailsPage({
  canEditSite = false,
  onAddProduct,
  renderSiteModel,
  renderStock,
  renderStockAndPrices,
}: {
  canEditSite?: boolean;
  onAddProduct?: (productId: number) => AddProductResult;
  renderSiteModel?: (productId: number) => ReactNode;
  renderStock?: (productId: number) => ReactNode;
  renderStockAndPrices?: (productId: number) => ReactNode;
}) {
  const { productSlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [notice, setNotice] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [addFeedback, setAddFeedback] = useState<AddProductFeedback | null>(null);
  const slug = productSlug?.trim() ?? '';
  const validSlug = slug.length > 0 && slug.length <= 255 && !slug.includes('/');
  const query = useGetAdminProductDetailsQuery(slug, { skip: !validSlug });
  const error = query.error as { code?: string; status?: number } | undefined;
  const notFound = error?.code === 'NotFound' || error?.status === 404;
  const onSlugChanged = (newSlug: string) => {
    setNotice(`Нова адреса: ${newSlug}`);
    navigate(`/catalog/${encodeURIComponent(newSlug)}${location.search}`, { replace: true });
  };
  const publicUrl =
    query.data?.exportToSite && query.data.productSlug.trim()
      ? `${appConfig.storefrontBaseUrl.replace(/\/$/, '')}/uk/catalog/product/${encodeURIComponent(query.data.productSlug)}`
      : null;

  useEffect(() => {
    headingRef.current?.focus();
  }, [slug, query.isLoading]);

  return (
    <Stack component="section" spacing={3}>
      <AdminDetailHeader
        backLabel="Назад до товарів"
        backTo={`/catalog${location.search}`}
        actions={
          query.data ? (
            <CanEdit>
              <Button
                onClick={() => setEditing(true)}
                startIcon={<EditOutlinedIcon />}
                variant="contained"
              >
                Редагувати
              </Button>
            </CanEdit>
          ) : undefined
        }
        headingRef={headingRef}
        title="Деталі товару"
      />
      {addFeedback && (
        <Alert onClose={() => setAddFeedback(null)} severity={addFeedback.severity}>
          {addFeedback.message}
        </Alert>
      )}
      {!validSlug || notFound ? (
        <Alert severity="info">Товар за цим посиланням не знайдено.</Alert>
      ) : query.isLoading ? (
        <PageLoader label="Завантаження товару" />
      ) : query.isError ? (
        <Alert action={<Button onClick={() => query.refetch()}>Повторити</Button>} severity="error">
          Не вдалося завантажити товар. Спробуйте ще раз.
        </Alert>
      ) : query.data ? (
        <>
          <ProductDetailsContent
            product={query.data}
            publicUrl={publicUrl}
            photoStorageUrl={photoStorageUrl}
            onAddProduct={
              onAddProduct
                ? (id) => setAddFeedback(addProductFeedback(onAddProduct(id)))
                : undefined
            }
          />
          {renderStockAndPrices?.(query.data.id)}
          {renderSiteModel?.(query.data.id)}
          {renderStock?.(query.data.id)}
          <PublicAddressCard pathPrefix={publicPathPrefix} slug={query.data.productSlug} />
          <ProductEditPanel
            canEditSite={canEditSite}
            onClose={() => setEditing(false)}
            onSlugChanged={onSlugChanged}
            open={editing}
            product={query.data}
          />
        </>
      ) : (
        <Alert severity="info">Деталі товару недоступні.</Alert>
      )}
      <NoticeSnackbar message={notice} onClose={() => setNotice(null)} />
    </Stack>
  );
}

export default ProductDetailsPage;
