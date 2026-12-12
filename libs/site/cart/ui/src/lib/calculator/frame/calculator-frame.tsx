import { cn } from '@site/shared/ui';

import styles from './calculator-theme.module.css';

import type { ReactNode } from 'react';

/** The calculator root: scoped «Накладна» tokens for light, dark and print around the whole tool. */
export function CalculatorFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-calculator=""
      className={cn(
        styles.root,
        '-mx-4 -my-8 min-w-0 px-4 py-6 font-sans sm:py-8 lg:-mx-6 lg:px-6',
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-[90rem] min-w-0 gap-6">{children}</div>
    </div>
  );
}

/** Marks a block as paper-only: hidden on screen, shown when printing. */
export const calculatorPrintOnly = styles.printOnly;
export const calculatorFlash = styles.flash;
