import {
  canImportRetailPrices,
  canRefreshSite,
  hasPermission,
  useAdminSession,
} from '@admin/core/auth';
import { ProductStockBlock } from '@admin/reports/feature';
import { RetailPricesButton } from '@admin/retail-prices/feature';
import { SiteRefreshButton } from '@admin/site-refresh/feature';

import type { SessionUser } from '@admin/core/auth';

function useAllowed(rule: (user: SessionUser) => boolean): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && rule(session.user);
}

/** «Завантажити роздрібні ціни»: only with `extra.retail-prices` and the edit of «Товари». */
export function RetailPricesAction() {
  return useAllowed(canImportRetailPrices) ? <RetailPricesButton /> : null;
}

/** «Оновити сайт»: only with the edit of any «Сайт» section, as the backend checks. */
export function SiteRefreshAction({ variant }: { variant?: 'icon' | 'text' }) {
  return useAllowed(canRefreshSite) ? <SiteRefreshButton variant={variant} /> : null;
}

/** The block «Склад» of a product: only with `reports.sales:view`, as the stock reports (spec 003 R-34). */
export function ProductStockSection({ productId }: { productId: number }) {
  const allowed = useAllowed((user) => hasPermission(user, 'reports.sales:view'));
  return allowed ? <ProductStockBlock productId={productId} /> : null;
}
