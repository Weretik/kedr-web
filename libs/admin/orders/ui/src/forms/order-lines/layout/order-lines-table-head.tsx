import { Box, TableCell, TableHead, TableRow } from '@mui/material';

/** Fixed widths of the number columns; the product takes the rest (variant A). */
const columns = [
  // Each width holds its widest content plus 16 px of padding (the delete column 8 px), so no cell
  // overflows and the table never scrolls sideways: stepper 100, «12 345,00 ₴» about 90, field 76.
  { label: 'Кількість', width: 120 },
  { label: 'Ціна, шт.', width: 108, align: 'right' },
  { label: '± за шт.', width: 92, align: 'right' },
  { label: 'Сума', width: 116, align: 'right' },
  { label: 'Дія', width: 44, hidden: true },
] as const;

/** How many columns a group header row spans. */
export const orderLineColumnCount = columns.length + 1;

const hiddenText = {
  clip: 'rect(0 0 0 0)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  whiteSpace: 'nowrap',
  width: 1,
} as const;

/** Short one-line headers; the price column says «Ціна (роздріб)» until a customer is chosen. */
export function OrderLinesTableHead({ retail }: { retail: boolean }) {
  return (
    <TableHead>
      <TableRow>
        <TableCell>Товар</TableCell>
        {columns.map((column, index) => (
          <TableCell
            align={'align' in column ? column.align : undefined}
            key={column.label}
            sx={{ whiteSpace: 'nowrap', width: column.width }}
          >
            {'hidden' in column ? (
              // Read by screen readers only: the narrow column holds the delete button.
              <Box component="span" sx={hiddenText}>
                {column.label}
              </Box>
            ) : index === 1 && retail ? (
              'Ціна (роздріб)'
            ) : (
              column.label
            )}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
