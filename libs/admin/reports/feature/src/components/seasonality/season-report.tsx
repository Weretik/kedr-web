import { Appear, HeatLegend, OverallSeasonChart, SeasonTable, SoonBanner } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';

import { InsightPagination } from '../insights/insight-pagination';

import type { SeasonView } from '../../hooks/insights/use-seasonality';
import type { Seasonality } from '@admin/reports/model';

interface SeasonReportProps {
  report: Seasonality;
  view: SeasonView;
  dataYears: string;
  fetching: boolean;
  searching: boolean;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

/** «Скоро сезон», «Загальний сезон» and the heat table (spec R-22). */
export function SeasonReport(props: SeasonReportProps) {
  const { report } = props;
  const soonKeys = new Set(report.soon.map((product) => product.key));
  const fading = { opacity: props.fetching ? 0.6 : 1, transition: 'opacity 200ms' };

  return (
    <>
      {report.soon.length > 0 ? (
        <Appear>
          <SoonBanner soon={report.soon} total={report.soonTotal} />
        </Appear>
      ) : null}
      <Appear order={1}>
        <SectionCard title={`Загальний сезон: оборот місяця проти середнього · ${props.dataYears}`}>
          <OverallSeasonChart overall={report.overall} />
        </SectionCard>
      </Appear>
      <Appear order={2}>
        <SectionCard
          sx={fading}
          title={`${props.view === 'seasonal' ? 'Сезонні товари' : 'Усі товари'}: ${report.total}`}
        >
          <HeatLegend />
          <Appear key={`${props.view}|${report.page}|${report.items[0]?.key}`}>
            <SeasonTable
              emptyText={props.searching ? 'Нічого не знайдено.' : 'Сезонних товарів немає.'}
              rows={report.items}
              soonKeys={soonKeys}
            />
          </Appear>
          <InsightPagination
            onPageChange={props.onPageChange}
            onPageSizeChange={props.onPageSizeChange}
            page={props.page}
            pageSize={props.pageSize}
            total={report.total}
          />
        </SectionCard>
      </Appear>
    </>
  );
}
