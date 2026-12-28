import { articlesRoutes } from '@admin/articles/feature';
import { CatalogDictionaryTab, useUnresolvedCodesCount } from '@admin/catalog-attributes/feature';
import { createCategoriesRoutes } from '@admin/categories/feature';
import { createClientsRoutes } from '@admin/clients/feature';
import { companyAdminRoutes, companyRoutes } from '@admin/company/feature';
import { LoginPage, loginPath, refreshSession, RequireAdminSession } from '@admin/core/auth';
import { HomeRedirect, NotFoundPage } from '@admin/core/shell';
import { createDashboardRoutes } from '@admin/dashboard/feature';
import { documentsRoutes } from '@admin/documents/feature';
import { galleryRoutes } from '@admin/gallery/feature';
import { homeContentRoutes } from '@admin/home-content/feature';
import { mediaRoutes } from '@admin/media/feature';
import { createOneCEmployeesRoutes } from '@admin/one-c-employees/feature';
import {
  addProductToCurrentOrder,
  createOrdersRoutes,
  CustomerOrdersPanel,
} from '@admin/orders/feature';
import { pageSeoRoutes } from '@admin/page-seo/feature';
import { priceTypesRoutes } from '@admin/price-types/feature';
import { createProductsRoutes } from '@admin/products/feature';
import { reportsRoutes } from '@admin/reports/feature';
import { rolesRoutes } from '@admin/roles/feature';
import { backgroundTasksRoutes } from '@admin/scheduling/feature';
import { createSeoReviewRoutes } from '@admin/seo-review/feature';
import { seoSettingsRoutes } from '@admin/seo-settings/feature';
import { createSiteModelsRoutes, ProductSiteModelSection } from '@admin/site-models/feature';
import { siteOrdersRoutes } from '@admin/site-orders/feature';
import { siteRedirectsRoutes } from '@admin/site-redirects/feature';
import { createProfileRoutes, createUsersRoutes } from '@admin/users/feature';
import { WarehouseStockButton, warehousesRoutes } from '@admin/warehouses/feature';
import { wholesaleContentRoutes } from '@admin/wholesale-content/feature';
import { createMyTasksRoutes, createWorkReportRoutes, MyTasksOverview } from '@admin/work/feature';
import { useRoutes } from 'react-router-dom';

import { AdminShellRoute } from './admin-shell-route';
import { guardSection } from './section-guard';
import { CustomerPicker } from '../slots/customer-picker/customer-picker';
import { CustomerPriceTypes } from '../slots/customer-price-types/customer-price-types';
import { CreateUserPanel } from '../slots/one-c-employees/create-user-panel';
import { useUserEmails } from '../slots/one-c-employees/use-user-emails';
import {
  ProductStockSection,
  RetailPricesAction,
  SiteRefreshAction,
} from '../slots/session/permission-actions';
import {
  useCanEditCatalog,
  useDashboardQuickActions,
  useSignedInUserId,
  useSignedInUserName,
} from '../slots/session/use-session-permissions';
import { ProductStockAndPrices } from '../slots/warehouse-stock/product-stock-and-prices';
import { useOrderWarehouseStock } from '../slots/warehouse-stock/use-order-warehouse-stock';
import { useStaffMembers, useWorkAssignees } from '../slots/work/use-staff-members';

const usersRoutes = createUsersRoutes({ useCurrentUserId: useSignedInUserId });
const profileRoutes = createProfileRoutes({ onProfileChanged: refreshSession });
const categoriesRoutes = createCategoriesRoutes({ useCanEditCatalog });
const siteModelsRoutes = createSiteModelsRoutes({
  useCanEditCatalog,
  renderDictionaryTab: (props) => <CatalogDictionaryTab {...props} />,
  useUnresolvedCodesCount,
});
const seoReviewRoutes = createSeoReviewRoutes({ useCanEditCatalog });
const dashboardRoutes = createDashboardRoutes({
  siteRefreshAction: <SiteRefreshAction variant="text" />,
  useQuickActions: useDashboardQuickActions,
  useViewerName: useSignedInUserName,
  workTasksCard: <MyTasksOverview />,
});

const clientsRoutes = createClientsRoutes({
  renderOrdersPanel: (counterpartyId, returnTo) => (
    <CustomerOrdersPanel counterpartyId={counterpartyId} returnTo={returnTo} />
  ),
});
const workReportRoutes = createWorkReportRoutes({ useStaffMembers });
const oneCEmployeesRoutes = createOneCEmployeesRoutes({ CreateUserPanel, useUserEmails });
const myTasksRoutes = createMyTasksRoutes({ useAssignees: useWorkAssignees });

export function AppRouter() {
  return useRoutes([
    { path: loginPath, element: <LoginPage /> },
    {
      element: (
        <RequireAdminSession>{(user) => <AdminShellRoute user={user} />}</RequireAdminSession>
      ),
      children: [
        { index: true, element: <HomeRedirect /> },
        guardSection('overview', dashboardRoutes),
        guardSection(
          'catalog.products',
          createProductsRoutes({
            onAddProduct: (productId) => addProductToCurrentOrder(String(productId)),
            renderSiteModel: (productId) => <ProductSiteModelSection productId={productId} />,
            renderListStock: ({ id, nameUk, stock }) => (
              <WarehouseStockButton productId={id} productName={nameUk} stock={stock} />
            ),
            renderStockAndPrices: (productId) => <ProductStockAndPrices productId={productId} />,
            renderStock: (productId) => <ProductStockSection productId={productId} />,
            listActions: <RetailPricesAction />,
            useCanEditCatalog,
          }),
        ),
        guardSection('catalog.categories', categoriesRoutes),
        guardSection('catalog.showcase', siteModelsRoutes),
        guardSection('catalog.price-types', priceTypesRoutes),
        guardSection('catalog.warehouses', warehousesRoutes),
        guardSection('catalog.media', mediaRoutes),
        guardSection(
          ['sales.orders', 'sales.history'],
          createOrdersRoutes({
            CustomerPicker,
            CustomerPriceTypes,
            useWarehouseStock: useOrderWarehouseStock,
          }),
        ),
        guardSection('sales.site-orders', siteOrdersRoutes),
        guardSection('sales.customers', clientsRoutes),
        guardSection('site.articles', articlesRoutes),
        guardSection('site.contacts', companyRoutes),
        guardSection('site.documents', documentsRoutes),
        guardSection('site.gallery', galleryRoutes),
        guardSection('site.home', homeContentRoutes),
        guardSection('site.wholesale', wholesaleContentRoutes),
        guardSection('site.page-seo', pageSeoRoutes),
        guardSection('site.seo-settings', seoSettingsRoutes),
        guardSection('site.redirects', siteRedirectsRoutes),
        guardSection('site.seo-review', seoReviewRoutes),
        guardSection('work.tasks', myTasksRoutes),
        guardSection('reports.sales', reportsRoutes),
        guardSection('system.requisites', companyAdminRoutes),
        guardSection('system.users', usersRoutes),
        guardSection('system.one-c-employees', oneCEmployeesRoutes),
        guardSection('system.roles', rolesRoutes),
        guardSection('system.work-report', workReportRoutes),
        guardSection('system.background-tasks', backgroundTasksRoutes),
        ...profileRoutes,
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ]);
}
