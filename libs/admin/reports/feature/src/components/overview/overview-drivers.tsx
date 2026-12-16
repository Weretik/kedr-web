import { DriversList } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useState } from 'react';

import type { DeviationSubject, SalesOverview } from '@admin/reports/model';

/** «Хто дав ріст і хто падіння»: products or buyers, the largest changes in dollars. */
export function OverviewDrivers({ overview }: { overview: SalesOverview }) {
  const [subject, setSubject] = useState<DeviationSubject>('products');

  return (
    <SectionCard
      action={
        <ToggleButtonGroup
          aria-label="Товари або покупці"
          exclusive
          onChange={(_event, value: DeviationSubject | null) => value && setSubject(value)}
          size="small"
          value={subject}
        >
          <ToggleButton value="products">Товари</ToggleButton>
          <ToggleButton value="buyers">Покупці</ToggleButton>
        </ToggleButtonGroup>
      }
      title="Хто дав ріст і хто падіння"
    >
      <DriversList
        drivers={subject === 'products' ? overview.productDrivers : overview.buyerDrivers}
      />
    </SectionCard>
  );
}
