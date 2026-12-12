import type {
  CalculatorLine,
  CalculatorProduct,
  CalculatorTotals,
  CheckoutDraft,
  CheckoutField,
  CheckoutFieldErrors,
  CheckoutResult,
  PasteOutcome,
} from '@site/cart/model';
import type { CompanyContacts } from '@site/core/config';
import type { Locale } from '@site/core/i18n';

/** A one-off message about the last change, shown above the sheet until the next change. */
export type CalculatorNotice =
  | { kind: 'merged' }
  | { kind: 'overflow'; codes: number[] }
  | { kind: 'limit'; skipped: number }
  | { kind: 'invalid-quantity' };

/** What can be undone right now: one removed line or a cleared calculation. */
export type CalculatorUndo = { kind: 'removed'; title: string } | { kind: 'cleared' };

export interface CalculatorSheetProps {
  locale: Locale;
  lines: CalculatorLine[];
  totals: CalculatorTotals;
  ready: boolean;
  locked: boolean;
  flashCode: number | null;
  onQuantityChange: (code: number, quantity: number) => boolean;
  onRemove: (code: number) => void;
  onRetryLookups: () => void;
}

export type CalculatorSearchState = 'idle' | 'loading' | 'ok' | 'failed';

export interface CalculatorSearchProps {
  locale: Locale;
  term: string;
  state: CalculatorSearchState;
  products: CalculatorProduct[];
  disabled: boolean;
  onTermChange: (term: string) => void;
  onPick: (product: CalculatorProduct) => void;
}

export interface CalculatorPasteProps {
  locale: Locale;
  open: boolean;
  text: string;
  recognising: boolean;
  outcomes: PasteOutcome[] | null;
  truncated: number;
  choices: Readonly<Record<number, number>>;
  skipped: ReadonlySet<number>;
  addableCount: number;
  disabled: boolean;
  onOpenChange: (open: boolean) => void;
  onTextChange: (text: string) => void;
  onInsertExample: () => void;
  onRecognise: () => void;
  onChoose: (lineNumber: number, code: number) => void;
  onSkip: (lineNumber: number) => void;
  onAdd: () => void;
}

export interface CalculatorNoticesProps {
  locale: Locale;
  notice: CalculatorNotice | null;
  undo: CalculatorUndo | null;
  shared: { invalid: string[] } | null;
  storageOff: boolean;
  onDismissNotice: () => void;
  onUndo: () => void;
  onRestoreOwn: () => void;
}

export interface CalculatorToolbarProps {
  locale: Locale;
  disabled: boolean;
  shareState: 'idle' | 'copied' | 'failed';
  onShare: () => void;
  onPrint: () => void;
  onClear: () => void;
}

export interface CalculatorOrderProps {
  locale: Locale;
  totals: CalculatorTotals;
  draft: CheckoutDraft;
  fieldErrors: CheckoutFieldErrors;
  result: CheckoutResult | null;
  pending: boolean;
  canSubmit: boolean;
  phone: CompanyContacts['phone'];
  onDraftChange: (field: CheckoutField, value: string) => void;
  onFieldBlur: (field: CheckoutField) => void;
  onSubmit: () => void;
}

export interface CalculatorReceiptView {
  orderId: string;
  lines: CalculatorLine[];
  totals: CalculatorTotals;
}

export interface CalculatorViewProps {
  locale: Locale;
  company: string;
  print: { printedAt: string; pageUrl: string } | null;
  toolbar: Omit<CalculatorToolbarProps, 'locale'>;
  notices: Omit<CalculatorNoticesProps, 'locale'>;
  search: Omit<CalculatorSearchProps, 'locale'>;
  paste: Omit<CalculatorPasteProps, 'locale'>;
  sheet: Omit<CalculatorSheetProps, 'locale'>;
  order: Omit<CalculatorOrderProps, 'locale'>;
  orderSheet: { open: boolean; onOpenChange: (open: boolean) => void };
  receipt: CalculatorReceiptView | null;
  onPrint: () => void;
  onNewCalculation: () => void;
}
