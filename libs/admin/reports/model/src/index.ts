export type {
  SalesMonth,
  SalesUploadResult,
  UploadedSalesMonth,
} from './entities/sales/sales-month';
export type {
  CurrencyAmount,
  MonthSales,
  ProductSalesRow,
  SalesBuyer,
  SalesByMonth,
  SalesByMonthFilter,
} from './entities/sales/sales-by-month';
export { salesBuyersLimit } from './entities/sales/sales-by-month';
export {
  defaultDeviationThreshold,
  deviationKinds,
  deviationMeasures,
  maxDeviationThreshold,
  minDeviationThreshold,
} from './entities/sales/sales-deviations';
export type {
  ComparisonBase,
  DeviationItem,
  DeviationItemFilter,
  DeviationItemMonth,
  DeviationItemPart,
  DeviationKind,
  DeviationMeasure,
  DeviationRow,
  DeviationsFilter,
  DeviationSubject,
  SalesDeviations,
} from './entities/sales/sales-deviations';
export type {
  LostBuyer,
  NewBuyer,
  OverviewDriver,
  OverviewDrivers,
  OverviewFigure,
  OverviewFilter,
  OverviewMonth,
  SalesOverview,
} from './entities/sales/sales-overview';
export { nameLinkKindLabels, notInAdminLabel } from './entities/sales/name-links';
export type {
  LinkCandidate,
  LinkNameInput,
  MarkNotInAdminInput,
  NameLinkKind,
  NameLinkRow,
  NameLinksFilter,
  NameLinksPage,
} from './entities/sales/name-links';
export {
  formatDollars,
  formatDollarsAxis,
  formatPercent,
  formatQuantity,
  formatReportPeriod,
  formatSignedDollars,
  formatSalesMonth,
  formatMonthName,
  formatMonthTitle,
  formatToMonth,
  formatShortMonth,
  formatUploadedAt,
} from './mappers/texts/report-format';
export {
  describeItem,
  describeUsual,
  formatDeviationDifference,
  formatDeviationValue,
} from './mappers/deviations/deviation-text';
export { searchDeviationRows } from './mappers/deviations/deviation-search';
export {
  deviationKindLabels,
  deviationTabTotals,
  formatPositions,
} from './mappers/deviations/deviation-totals';
export {
  chosenAnalysisMonth,
  monthInYear,
  oldestFirst,
} from './mappers/deviations/analysis-months';
export { wholeMonthItem } from './mappers/deviations/whole-month-item';
export { wholeMonthReport } from './mappers/deviations/whole-month-report';
export type { DeviationTabTotal } from './mappers/deviations/deviation-totals';
export { figureDelta, overviewSummary } from './mappers/texts/overview-summary';
export type { SummaryLine } from './mappers/texts/overview-summary';
export { overviewChartData } from './mappers/charts/overview-chart-data';
export type { OverviewChartData } from './mappers/charts/overview-chart-data';
export { monthOf, monthsOfYear, storedYears, yearCompare } from './mappers/charts/year-compare';
export type { YearCompareData } from './mappers/charts/year-compare';
export { itemChartData } from './mappers/charts/item-chart-data';
export type { ItemChartData } from './mappers/charts/item-chart-data';
export { namesWithoutCodeText, salesUploadText } from './mappers/uploads/sales-upload-text';
export { latestSalesUpload, latestStockUpload } from './mappers/uploads/latest-upload';
export type { LatestUpload, LatestUploadStatus } from './mappers/uploads/latest-upload';
export { formatDayMonth, uploadedMonths } from './mappers/upload-checks/upload-overview';
export type {
  UploadCheck,
  UploadFigure,
  UploadHrefs,
  UploadLink,
  UploadLinkTarget,
  UploadedMonths,
} from './mappers/upload-checks/upload-overview';
export {
  salesUploadChecks,
  salesUploadFigures,
} from './mappers/upload-checks/sales-upload-overview';
export {
  stockUploadChecks,
  stockUploadFigures,
} from './mappers/upload-checks/stock-upload-overview';
export { salesTurnoverYears } from './mappers/charts/sales-turnover-years';
export type { SalesTurnoverYears } from './mappers/charts/sales-turnover-years';
export { deviationThresholdIssue } from './validators/threshold-rules';
export { formatAxisNumber, salesValue, valuesByMonth } from './mappers/charts/sales-chart-data';
export { barNumber } from './mappers/charts/bar-number';
export { salesUploadRefreshMs, salesUploadStatuses } from './entities/sales/sales-upload';
export type { SalesUpload, SalesUploadStatus } from './entities/sales/sales-upload';
export { isUploadPending, uploadsFinishedSince } from './mappers/uploads/upload-status';
export { stockUploadText } from './mappers/uploads/stock-upload-text';
export { insightDefaultPageSize, insightPageSizes } from './entities/insights/sales-period';
export type { InsightPeriod, PeriodKind, SalesPeriod } from './entities/insights/sales-period';
export type {
  YearOverYear,
  YearOverYearFilter,
  YearOverYearGroup,
  YearOverYearMonth,
  YearOverYearRow,
  YearOverYearSummaryGroup,
} from './entities/insights/year-over-year';
export { buyerFlowGroups, lostAfterLimits, lostAfterOptions } from './entities/insights/buyer-flow';
export type {
  BuyerFlow,
  BuyerFlowFilter,
  BuyerFlowGroup,
  BuyerFlowMonth,
  BuyerFlowRow,
  BuyerFlowSummaryGroup,
} from './entities/insights/buyer-flow';
export {
  changePeriodKind,
  changePeriodMonth,
  changePeriodRange,
  changePeriodYear,
  monthPeriod,
  periodMonthOptions,
  periodYears,
} from './mappers/period/period-change';
export type { PeriodMonthOption } from './mappers/period/period-change';
export {
  periodLink,
  periodParamNames,
  periodParams,
  readPeriod,
} from './mappers/period/period-params';
export { monthOptionLabel, periodFor, periodShort } from './mappers/period/period-text';
export {
  buyerFlowGroupLabels,
  yearOverYearGroupLabels,
  formatBuyers,
  formatProducts,
  formatSubjectCount,
} from './mappers/insights/insight-text';
export { differenceBars, pairedMonthBars, rowChartMonth } from './mappers/insights/year-bars';
export { buyerFlowChartData } from './mappers/insights/buyer-flow-chart';
export type { BuyerFlowChartData } from './mappers/insights/buyer-flow-chart';
export { abcClasses } from './entities/insights/sales-abc';
export type {
  AbcClass,
  AbcClassSummary,
  AbcConcentration,
  AbcParetoPoint,
  AbcRow,
  AbcSubject,
  AbcTopBuyer,
  SalesAbc,
  SalesAbcFilter,
} from './entities/insights/sales-abc';
export { seasonViews } from './entities/insights/seasonality';
export type {
  SeasonalProduct,
  Seasonality,
  SeasonalityFilter,
  SeasonView,
} from './entities/insights/seasonality';
export type {
  BuyerSuggestion,
  BuyerSuggestions,
  StoppedProduct,
} from './entities/insights/buyer-suggestions';
export {
  abcClassChange,
  abcClassLabels,
  abcRowCount,
  abcTableTitle,
  formatShare,
} from './mappers/abc/abc-classes';
export { paretoChartData } from './mappers/abc/pareto-chart';
export type { ParetoChartData } from './mappers/abc/pareto-chart';
export { concentrationParts, top10Grew } from './mappers/abc/abc-concentration';
export type { ConcentrationPart } from './mappers/abc/abc-concentration';
export {
  heatCell,
  overallBars,
  seasonFigures,
  seasonMonthLabels,
  wholeCalendarMonths,
} from './mappers/season/season-heat';
export type {
  HeatCell,
  HeatLevel,
  OverallBar,
  RunningMonthFigure,
  SeasonFigures,
  SeasonMonthFigure,
} from './mappers/season/season-heat';
export {
  buyBeforeLabel,
  buyMonth,
  runningMonthCard,
  dataYearsLabel,
  peakLabel,
  seasonSentence,
  soonHint,
  timesLabel,
  soonTitle,
} from './mappers/season/season-labels';
// «Склад» (spec admin/reports/003).
export {
  discrepancyChartMonths,
  discrepancyMonths,
} from './mappers/stock-discrepancies/discrepancy-months';
export type { DiscrepancyMonthsView } from './mappers/stock-discrepancies/discrepancy-months';
export type {
  StockAmount,
  StockListFilter,
  StockMonthFilter,
  StockPage,
  StockProductRef,
} from './entities/stock-data/stock-filter';
export { uploadDataKinds } from './entities/stock-data/stock-month';
export type {
  StockMonth,
  StockNegativeRow,
  StockUpload,
  StockUploadResult,
  UploadDataKind,
  UploadedStockMonth,
} from './entities/stock-data/stock-month';
export {
  discrepancyDirections,
  discrepancyReasons,
} from './entities/stock-data/stock-discrepancies';
export type {
  DiscrepancyDirection,
  DiscrepancyMonth,
  DiscrepancyReason,
  DiscrepancyRow,
  DiscrepancyTotal,
  StockDiscrepancies,
  StockDiscrepanciesFilter,
} from './entities/stock-data/stock-discrepancies';
export { matchingLists } from './entities/stock-data/stock-matching';
export type {
  CodeLinkInput,
  HideStockCodeInput,
  NotProductInput,
  CodeLinkRow,
  CodeSuggestion,
  CodeWithoutProduct,
  MatchingList,
  StockCodeLinks,
  StockCodesWithoutProduct,
  StockMatchingFilter,
} from './entities/stock-data/stock-matching';
export { stockStatuses } from './entities/stock-data/stock-product';
export type {
  StockBatch,
  StockProduct,
  StockProductBuyer,
  StockProductMonth,
  StockStatus,
} from './entities/stock-data/stock-product';
export { summaryActionKinds } from './entities/stock-analysis/stock-summary';
export type {
  StockChange,
  StockSummary,
  SummaryAction,
  SummaryActionKind,
  SummaryGroup,
  SummarySeriesMonth,
  SummaryTopRow,
} from './entities/stock-analysis/stock-summary';
export { slowMinMonths, slowModes } from './entities/stock-analysis/stock-slow';
export type {
  SlowMinMonths,
  SlowMode,
  SlowRow,
  SlowTrendMonth,
  StockSlow,
  StockSlowFilter,
} from './entities/stock-analysis/stock-slow';
export { purchaseKinds } from './entities/stock-analysis/stock-purchases';
export type {
  OverboughtRow,
  PurchaseKind,
  StockPurchases,
  StockPurchasesFilter,
  ToOrderRow,
  UnderboughtRow,
} from './entities/stock-analysis/stock-purchases';
export type {
  ForecastRow,
  StockForecast,
  StockForecastFilter,
} from './entities/stock-analysis/stock-forecast';
export type { StockTurnover, TurnoverGroup } from './entities/stock-analysis/stock-turnover';
export { abcViews, stabilities } from './entities/stock-analysis/stock-abc';
export type {
  AbcView,
  MatrixCell,
  MatrixCellSummary,
  MatrixRow,
  Stability,
  StockAbc,
  StockAbcFilter,
} from './entities/stock-analysis/stock-abc';
export {
  changeStockYear,
  defaultStockMonth,
  readStockMonth,
  stockMonthOptions,
} from './mappers/stock-month/stock-default-month';
export {
  monthGenitive,
  monthIn,
  monthOfAfter,
  monthYearGenitive,
  shortMonth,
  shortMonthYear,
  stockEndTitle,
  stockForMonth,
  stockNote,
} from './mappers/stock-month/stock-month-text';
export {
  formatChange,
  formatSeasonIndex,
  formatCover,
  formatDays,
  formatGroups,
  formatPerMonth,
  formatPieces,
} from './mappers/stock-month/stock-format';
export { slowActions, slowReason } from './mappers/stock-texts/slow-reason';
export type { StockChipText, StockTone } from './mappers/stock-texts/slow-reason';
export { summaryActionText } from './mappers/stock-texts/summary-actions';
export type { SummaryActionText, SummaryTarget } from './mappers/stock-texts/summary-actions';
export { discrepancyReason } from './mappers/stock-texts/discrepancy-reason';
export { productNote, productRecommendation } from './mappers/stock-texts/product-advice';
export {
  abcClassShares,
  matrixAdvice,
  matrixRowAdvice,
  stabilityTexts,
} from './mappers/stock-texts/matrix-advice';
export { dollarSeries, lastChange, summaryTrendNote } from './mappers/stock-charts/summary-trend';
export { coverBar, coverTone, discrepancyCells, pageOf } from './mappers/stock-charts/cover-bars';
export type { DiscrepancyTone } from './mappers/stock-charts/cover-bars';
export { seasonChartData } from './mappers/stock-charts/season-chart';
export { matchVerdictLabels, nameDifference } from './mappers/stock-matching/name-difference';
export type { MatchVerdict } from './mappers/stock-matching/name-difference';
export { mean, meanAndMedian, median } from './mappers/statistics/month-statistics';
export type { MeanAndMedian } from './mappers/statistics/month-statistics';
export { lineAxisRange } from './mappers/statistics/axis-range';
