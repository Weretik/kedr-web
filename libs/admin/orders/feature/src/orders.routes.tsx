import { lazy } from 'react';

import { OrderTables } from './components/order-tables';

import type { OrderWarehouseStock, PriceTypeUsage } from '@admin/orders/model';
import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';

export interface CustomerPickerProps {
  value: string;
  onChange: (id: string, name: string) => void;
  label: string;
}
export type CustomerPickerComponent = ComponentType<CustomerPickerProps>;
/** The chosen customer's price types in the «Клієнт» card, with how many lines each one priced. */
export interface CustomerPriceTypesProps {
  counterpartyId: string;
  usage: PriceTypeUsage;
}
export type CustomerPriceTypesComponent = ComponentType<CustomerPriceTypesProps>;
/** What the orders feature takes from the clients and warehouses domains through the app. */
export interface OrderSlots {
  CustomerPicker: CustomerPickerComponent;
  CustomerPriceTypes: CustomerPriceTypesComponent;
  /** Stock by warehouse of the products of an order set; one request for all of them. */
  useWarehouseStock: (productIds: readonly string[]) => OrderWarehouseStock;
}
const NewOrderPage = lazy(() => import('./pages/new-order-page'));
const OrderDetailPage = lazy(() => import('./pages/order-detail-page'));
const DraftDetailPage = lazy(() => import('./pages/draft-detail-page'));
const DraftEditPage = lazy(() => import('./pages/draft-edit-page'));
const ProductPickerPage = lazy(() => import('./pages/product-picker-page'));

export function createOrdersRoutes(slots: OrderSlots): RouteObject[] {
  return [
    { path: 'orders', element: <OrderTables prefix="orders" /> },
    { path: 'orders/new', element: <NewOrderPage {...slots} /> },
    { path: 'orders/pick-products', element: <ProductPickerPage target="order" /> },
    {
      path: 'orders/drafts/:draftId/edit',
      element: <DraftEditPage {...slots} />,
    },
    { path: 'orders/drafts/:draftId/pick-products', element: <ProductPickerPage target="draft" /> },
    { path: 'orders/drafts/:draftId', element: <DraftDetailPage /> },
    { path: 'orders/:orderId', element: <OrderDetailPage /> },
  ];
}
export function CustomerOrdersPanel({
  counterpartyId,
  returnTo,
}: {
  counterpartyId: string;
  returnTo: string;
}) {
  return (
    <OrderTables
      counterpartyId={counterpartyId}
      panelOnly
      prefix="customerOrders"
      returnTo={returnTo}
    />
  );
}
