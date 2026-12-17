import { DriversList } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';

import type { DeviationSubject, SalesOverview } from '@admin/reports/model';

interface OverviewDriversProps {
  overview: SalesOverview;
  /** «Товари | Покупці» of the page panel. */
  subject: DeviationSubject;
}

/** «Хто дав ріст і хто падіння»: products or buyers, the largest changes in dollars. */
export function OverviewDrivers({ overview, subject }: OverviewDriversProps) {
  return (
    <SectionCard
      title={`Хто дав ріст і хто падіння: ${subject === 'products' ? 'товари' : 'покупці'}`}
    >
      <DriversList
        drivers={subject === 'products' ? overview.productDrivers : overview.buyerDrivers}
      />
    </SectionCard>
  );
}
