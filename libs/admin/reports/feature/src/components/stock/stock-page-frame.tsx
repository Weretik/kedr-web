import { AdminPageHeader } from '@admin/shared/ui';
import { Stack } from '@mui/material';

import { StockFilters } from './stock-filters';
import { StockProductPanel } from './stock-product-panel';
import { noStockMonthsText } from '../../hooks/stock-data/use-stock-month';
import { NoMonthsAlert } from '../insights/no-months-alert';

import type { useStockList } from '../../hooks/stock-data/use-stock-list';
import type { ReactNode } from 'react';

interface StockPageFrameProps {
  title: string;
  view: ReturnType<typeof useStockList>;
  /** The page body once the month is known. */
  children: ReactNode;
  /** «Розбіжності» has no group filter. */
  withGroup?: boolean;
}

/** The frame of a «Склад» list page: header, «no months», filters, body and the product panel (R-26). */
export function StockPageFrame({ children, title, view, withGroup = true }: StockPageFrameProps) {
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title={title} />
      <NoMonthsAlert
        emptyText={noStockMonthsText}
        monthsError={view.monthsError}
        noMonths={view.noMonths}
        onRetry={view.refetchMonths}
      />
      {view.month ? (
        <>
          <StockFilters
            group={view.group}
            groups={withGroup ? view.groups : undefined}
            month={view.month}
            months={view.months}
            onGroupChange={withGroup ? view.setGroup : undefined}
            onMonthChange={view.setMonth}
            onSearchChange={view.setSearch}
            search={view.search}
          />
          {children}
        </>
      ) : null}
      <StockProductPanel code={view.product} month={view.month} onClose={view.closeProduct} />
    </Stack>
  );
}
