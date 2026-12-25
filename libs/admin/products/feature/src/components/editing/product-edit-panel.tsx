import { useSectionAccess } from '@admin/shared/access';
import { AdminEditPanel, SlugEditCard } from '@admin/shared/ui';

import { ProductMediaSection } from './product-media-section';
import { ProductSiteVisibilitySection } from './product-site-visibility-section';
import { useProductSlugChange } from '../../hooks/editing/use-product-slug-change';

const publicPathPrefix = '/uk/product/';

export interface EditedProduct {
  id: number;
  nameUk: string;
  productSlug: string;
}

interface ProductEditPanelProps {
  product: EditedProduct | undefined;
  open: boolean;
  /** Whether «Показувати на сайті» can be changed; the site address is up to «SEO-адмін» only. */
  canEditSite: boolean;
  onClose: () => void;
  onSlugChanged: (slug: string) => void;
}

/**
 * What the admin may edit in a product: photos and scheme, «Показувати на сайті», and the site address.
 * Names, prices, and stock come from 1С and stay read-only.
 */
export function ProductEditPanel({
  canEditSite,
  onClose,
  onSlugChanged,
  open,
  product,
}: ProductEditPanelProps) {
  const { canEditSeo } = useSectionAccess();
  const slugChange = useProductSlugChange(product?.id, onSlugChanged);

  return (
    <AdminEditPanel
      busy={slugChange.saving}
      onClose={onClose}
      open={open && product !== undefined}
      subtitle={product ? `${product.nameUk} · ID ${product.id}` : undefined}
      title="Редагування товару"
    >
      {product ? (
        <>
          <ProductMediaSection productId={product.id} />
          {canEditSite ? (
            <ProductSiteVisibilitySection
              productId={product.id}
              productSlug={product.productSlug}
            />
          ) : null}
          {canEditSeo ? (
            <SlugEditCard
              currentSlug={product.productSlug}
              error={slugChange.error}
              onSubmit={(input) => void slugChange.submit(input)}
              pathPrefix={publicPathPrefix}
              saving={slugChange.saving}
            />
          ) : null}
        </>
      ) : null}
    </AdminEditPanel>
  );
}
