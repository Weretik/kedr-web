import { z } from 'zod';

const code = z.string().nullable();
const amounts = z.array(z.object({ currency: z.string(), amount: z.number() }));

/** Runtime shapes of the report answers; mappers receive data that passed these schemas. */
export const salesMonthSchema = z.object({
  month: z.string(),
  periodFrom: z.string(),
  periodTo: z.string(),
  isWholeMonth: z.boolean(),
  sourceName: z.string(),
  uploadedAt: z.string(),
  lines: z.number(),
});

export const salesMonthListSchema = z.array(salesMonthSchema);

export const salesUploadSchema = z.object({
  months: z.array(
    z.object({
      month: z.string(),
      periodFrom: z.string(),
      periodTo: z.string(),
      replaced: z.boolean(),
      lines: z.number(),
    }),
  ),
  lines: z.number(),
  buyers: z.number(),
  products: z.number(),
  unlinkedProducts: z.number(),
  unlinkedBuyers: z.number(),
  skippedRows: z.number(),
  skippedExamples: z.array(z.string()),
});

const monthSalesSchema = z.object({ month: z.string(), quantity: z.number(), turnover: amounts });

export const salesByMonthSchema = z.object({
  months: z.array(z.string()),
  products: z.array(
    z.object({
      productKey: z.string(),
      productName: z.string(),
      productCode: code,
      months: z.array(monthSalesSchema),
      totalQuantity: z.number(),
      totalTurnover: amounts,
    }),
  ),
  page: z.number(),
  pageSize: z.number(),
  totalProducts: z.number(),
  monthTotals: z.array(monthSalesSchema),
});

export const salesBuyerListSchema = z.array(z.object({ key: z.string(), name: z.string() }));

const deviationRowSchema = z.object({
  productKey: z.string(),
  productName: z.string(),
  productCode: code,
  currency: code,
  usual: z.number(),
  current: z.number(),
  difference: z.number(),
  differencePercent: z.number().nullable(),
  monthsSold: z.number(),
});

export const salesDeviationsSchema = z.object({
  month: z.string(),
  periodFrom: z.string(),
  periodTo: z.string(),
  isWholeMonth: z.boolean(),
  comparedMonths: z.array(z.string()),
  threshold: z.number(),
  measure: z.enum(['quantity', 'turnover']),
  sagging: z.array(deviationRowSchema),
  overNorm: z.array(deviationRowSchema),
  rare: z.array(deviationRowSchema),
  rareTotal: z.number(),
});

export const nameLinksPageSchema = z.object({
  items: z.array(
    z.object({
      key: z.string(),
      name: z.string(),
      lines: z.number(),
      targetCode: code,
      targetName: code,
      isManual: z.boolean(),
      notInAdmin: z.boolean(),
    }),
  ),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
});

export const linkCandidateListSchema = z.array(z.object({ code: z.string(), name: z.string() }));
