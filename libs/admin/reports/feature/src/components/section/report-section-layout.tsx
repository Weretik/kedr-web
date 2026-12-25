import { ReportSectionCard } from '@admin/reports/ui';
import { AdminPageHeader, PageLoader } from '@admin/shared/ui';
import { Stack, Tab, Tabs } from '@mui/material';
import { Suspense } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

import { tabAddress } from '../../model/report-sections';

import type { ReportSection } from '../../model/report-sections';

/**
 * A page of the menu block «Звіти» (spec admin/reports/003 R-38): its title and the reports as tabs
 * with the green line; each tab is a link with its own address, so old links keep working.
 */
export function ReportSectionLayout({ section }: { section: ReportSection }) {
  const { pathname, search } = useLocation();
  const open = section.tabs.find((tab) => tab.path === pathname.replace(/\/+$/, ''));

  return (
    <Stack spacing={3}>
      <AdminPageHeader title={section.title} />
      <ReportSectionCard
        tabs={
          <Tabs
            allowScrollButtonsMobile
            aria-label={section.title}
            scrollButtons="auto"
            sx={{ px: { xs: 1, sm: 3 } }}
            value={open?.path ?? false}
            variant="scrollable"
          >
            {section.tabs.map((tab) => (
              <Tab
                aria-current={tab === open ? 'page' : undefined}
                component={Link}
                key={tab.path}
                label={tab.label}
                to={tabAddress(tab.path, search)}
                value={tab.path}
              />
            ))}
          </Tabs>
        }
      >
        <Suspense fallback={<PageLoader label="Завантаження звіту" />}>
          <Outlet />
        </Suspense>
      </ReportSectionCard>
    </Stack>
  );
}
