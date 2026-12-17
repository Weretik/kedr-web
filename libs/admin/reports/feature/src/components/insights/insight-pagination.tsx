import { insightPageSizes } from '@admin/reports/model';
import { TablePagination } from '@mui/material';

interface InsightPaginationProps {
  total: number;
  /** From 1. */
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

/** The admin pages under an insight table: 25 / 50 / 100 rows (R-24). */
export function InsightPagination({
  onPageChange,
  onPageSizeChange,
  page,
  pageSize,
  total,
}: InsightPaginationProps) {
  return (
    <TablePagination
      component="div"
      count={total}
      onPageChange={(_event, value) => onPageChange(value + 1)}
      onRowsPerPageChange={(event) => onPageSizeChange(Number(event.target.value))}
      page={page - 1}
      rowsPerPage={pageSize}
      rowsPerPageOptions={[...insightPageSizes]}
    />
  );
}
