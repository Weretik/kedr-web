'use client';

import { parsePastedList, pasteAdditions, resolvePasteOutcomes } from '@site/cart/model';
import { CALCULATOR_EXAMPLE_LINES } from '@site/cart/ui';
import { useState } from 'react';

import { calculatorPurchaseMode } from './calculator-actions';

import type { CalculatorActions } from './calculator-actions';
import type { CalculatorStore } from '../state/calculator-store';
import type { CalculatorLookup, PasteLookups, PasteOutcome } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

/** The lookup Server Function accepts names up to 100 characters; a longer line is reported as not checked. */
const MAX_NAME_LENGTH = 100;

/** Paste panel: read the list, look up its codes and names, let the customer pick or skip, then add. */
export function useCalculatorPaste(
  locale: Locale,
  lookup: CalculatorActions['lookup'],
  store: CalculatorStore,
) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [recognising, setRecognising] = useState(false);
  const [result, setResult] = useState<{ outcomes: PasteOutcome[]; truncated: number } | null>(
    null,
  );
  const [choices, setChoices] = useState<Record<number, number>>({});
  const [skipped, setSkipped] = useState<ReadonlySet<number>>(new Set());

  const recognise = async () => {
    if (recognising) return;
    const parsed = parsePastedList(text);
    const known = store.getSnapshot().lookups;
    const codes = [
      ...new Set(parsed.lines.flatMap((line) => (line.kind === 'code' ? [line.code] : []))),
    ];
    const names = [
      ...new Set(
        parsed.lines.flatMap((line) =>
          line.kind === 'name' && !line.quantityIssue && line.query.length <= MAX_NAME_LENGTH
            ? [line.query]
            : [],
        ),
      ),
    ];
    const missing = codes.filter((code) => known[code]?.state !== 'found');
    setRecognising(true);
    const answer =
      missing.length || names.length
        ? await lookup({ locale, codes: missing, names }).catch(() => null)
        : null;
    const failed: CalculatorLookup = { state: 'failed' };
    const lookups: PasteLookups = {
      codes: Object.fromEntries(
        codes.map((code) => [
          code,
          known[code]?.state === 'found' ? known[code] : (answer?.codes[code] ?? failed),
        ]),
      ),
      names: Object.fromEntries(
        names.map((name) => [name, answer?.names[name] ?? { state: 'failed' as const }]),
      ),
    };
    setResult({
      outcomes: resolvePasteOutcomes(parsed.lines, lookups, calculatorPurchaseMode),
      truncated: parsed.truncated,
    });
    setChoices({});
    setSkipped(new Set());
    setRecognising(false);
  };

  const additions = result
    ? pasteAdditions(result.outcomes, choices, skipped)
    : { entries: [], products: [] };
  const add = () => {
    store.add(additions.entries, additions.products);
    setText('');
    setResult(null);
    setOpen(false);
  };

  return {
    open,
    text,
    recognising,
    outcomes: result?.outcomes ?? null,
    truncated: result?.truncated ?? 0,
    choices,
    skipped,
    addableCount: additions.entries.length,
    onOpenChange: setOpen,
    onTextChange: (value: string) => {
      setText(value);
      setResult(null);
    },
    onInsertExample: () => {
      setText(CALCULATOR_EXAMPLE_LINES.join('\n'));
      setResult(null);
    },
    onRecognise: () => void recognise(),
    onChoose: (lineNumber: number, code: number) =>
      setChoices((current) => ({ ...current, [lineNumber]: code })),
    onSkip: (lineNumber: number) => setSkipped((current) => new Set(current).add(lineNumber)),
    onAdd: add,
  };
}
