import { stockShortage } from './stock-shortage';

import type { LinePricing } from '../pricing/line-pricing';

export interface LineError {
  label: 'Знижка' | 'Знижка/Націнка' | 'Кількість';
  text: string;
}

/** Everything wrong with a line: what the manager is typing wins over the price it would give. */
export function lineErrors(
  line: Pick<LinePricing, 'stock' | 'quantity' | 'issue'>,
  typingError: string,
): LineError[] {
  const errors: LineError[] = [];
  if (typingError) errors.push({ label: 'Знижка/Націнка', text: typingError });
  else if (line.issue) errors.push({ label: 'Знижка', text: line.issue });
  const shortage = stockShortage(line.stock, line.quantity);
  if (shortage) errors.push({ label: 'Кількість', text: shortage });
  return errors;
}
