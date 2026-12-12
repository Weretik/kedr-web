import { formatPrintDate, printCalculation } from './print-calculation';

describe('print calculation', () => {
  it('opens the browser print dialog after the paper header is rendered', async () => {
    const print = vi.fn();
    const ready = vi.fn();
    await printCalculation({ print, requestAnimationFrame: (callback) => (callback(0), 0) }, ready);
    expect(ready).toHaveBeenCalledBefore(print);
    expect(print).toHaveBeenCalledTimes(1);
  });

  it('formats the print date in the page language', () => {
    expect(formatPrintDate('uk', new Date('2026-12-12T10:00:00Z'))).toMatch(/^12\.12\.2026/);
  });
});
