import { Button } from '@site/shared/ui';

import { PasteOutcomeRow } from './paste-outcome-row';
import { getCalculatorCopy } from '../../i18n/calculator-copy';

import type { CalculatorPasteProps } from '../view/calculator-ui-props';

type PasteResultsProps = Pick<
  CalculatorPasteProps,
  | 'locale'
  | 'truncated'
  | 'choices'
  | 'skipped'
  | 'addableCount'
  | 'disabled'
  | 'onChoose'
  | 'onSkip'
  | 'onAdd'
> & { outcomes: NonNullable<CalculatorPasteProps['outcomes']> };

/** What the paste found, line by line, and the button that adds the recognised lines. */
export function PasteResults({
  locale,
  outcomes,
  truncated,
  choices,
  skipped,
  addableCount,
  disabled,
  onChoose,
  onSkip,
  onAdd,
}: PasteResultsProps) {
  const copy = getCalculatorCopy(locale);
  return (
    <div className="grid min-w-0 gap-3">
      <ul className="min-w-0">
        {outcomes.map((outcome) => (
          <PasteOutcomeRow
            key={outcome.lineNumber}
            locale={locale}
            outcome={outcome}
            chosen={choices[outcome.lineNumber]}
            skipped={skipped.has(outcome.lineNumber)}
            onChoose={(code) => onChoose(outcome.lineNumber, code)}
            onSkip={() => onSkip(outcome.lineNumber)}
          />
        ))}
      </ul>
      {truncated > 0 && (
        <p className="text-sm text-(--oc-warn)">
          {copy.pasteTruncated} {truncated}
        </p>
      )}
      <Button
        type="button"
        className="h-11 justify-self-start bg-(--oc-ink) text-(--oc-on-ink) hover:bg-(--oc-ink)/90"
        disabled={disabled || addableCount === 0}
        onClick={onAdd}
      >
        {copy.addRecognised}: {addableCount}
      </Button>
    </div>
  );
}
